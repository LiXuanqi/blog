---
title: Don't guess. Profile it.
date: 2025-10-12
description: "Dropping one column took around ten minutes. I thought we had to rewrite part of our in-memory database before we could launch."
tags: ["Databases", "Performance"]
visible: true
---

## Overview

During the production rollout of Airtable's new [in-memory relational database](https://medium.com/airtable-eng/rewriting-our-database-in-rust-f64e37a482ef), we saw it take ten-ish minutes to drop a single column.

I had a pretty good explanation for where the time went. The trouble was, my fix would push our launch back by weeks.

We'd known about this particular inefficiency since we built the MVP. We'd even discussed how to fix it. I figured we'd finally found a table big enough to justify doing the work.

Here's a smaller table to illustrate what our database was doing. Imagine we have a `users` table and we're getting rid of nicknames.

```sql
ALTER TABLE users DROP COLUMN nickname;
```

If you were doing this on a whiteboard, you'd erase the middle column and go to lunch.

| id  | nickname | city    |
| --- | -------- | ------- |
| 42  | Jo       | Seattle |
| 43  | Sam      | Boston  |

Database engineers often call a row a _tuple_. Here's a simplified view of what happened to the first tuple when we dropped `nickname`.

```text
Before    [42, "Jo", "Seattle"]
After     [42, "Seattle"]
```

To get rid of `"Jo"`, we built a new tuple containing the two values we wanted to keep. Then we did the same thing for Sam, and for every other row in the table.

The expensive part was all the data we _kept_. Even with everything in memory, we still had to read those values from the old tuples and write them into new ones.

Andy Pavlo and Bohan Zhang illustrate the same copying cost in [The Part of PostgreSQL We Hate the Most](https://www.cs.cmu.edu/~pavlo/blog/2023/04/the-part-of-postgresql-we-hate-the-most.html). Their example is a PostgreSQL `UPDATE` on a table with 1,000 columns. Change one value in one row and PostgreSQL creates a new tuple that also contains the 999 unchanged values.

Now take their 1,000-column table and run _our_ implementation of `DROP COLUMN` on it. We'd copy 999 unchanged values for **every row in the table**. On a million rows, that's nearly a billion values copied to get rid of one column.

That's why I was so convinced I knew where the time went.

## Could we drop a column without touching any rows?

What if we left `"Jo"` right where it was? We could [mark the column as dropped in the schema](https://15721.courses.cs.cmu.edu/spring2020/slides/08-storage.pdf#page=40) and skip it when reading old rows. The next time we wrote the row, we could leave the nickname out.

Our database uses multiversion concurrency control (MVCC), which lets transactions read different versions of a row. We wanted to version the table schema, too. That way, a report that started before the drop could still read Jo's nickname. A new query would skip it. If we later added a `plan` column with a default of `'free'`, the reader could fill that in, too.

![The stored tuple stays 42, Jo, Seattle. After dropping nickname, a new transaction sees 42, Seattle. After adding plan, it sees 42, Seattle, free.](/production-profile/schema-versions.svg)

The schema we used to write the tuple tells us where to find each value. The schema visible to the transaction tells us what to return. Mix those up and we might report that Jo lives in a city called Jo.

Here's one reason I expected the work to take weeks. When the last report that can see `nickname` finishes, can we throw away the old layout?

Jo's row might sit untouched for another year. We still need to know that Seattle is the _third_ field in that tuple. We'd have to track which layouts were still in use and handle transactions that started writing under one schema and tried to commit under another. And we'd need to measure what all that extra work cost on ordinary reads.

I was ready to start.

## Timing a production profile

Andrew, our tech lead, suggested I profile the operation in production first.

To profile our native Rust code, I had to attach a profiler to the database process. I wanted to start recording just before the database began dropping the column.

I looked at previous runs to estimate when that would happen. Then I worked backward to give myself enough time to run a series of Kubernetes, Docker, and `perf` commands. The trouble was, the column drop started at different times from one run to the next.

If I started recording too early, I'd capture so much unrelated work that the profile could get too big for our viewer to open. If I waited too long, I'd miss the part I wanted to see.

## Why was a cache lookup so expensive?

When I finally got a usable profile, I looked for tuple reconstruction. It was easy to spot. The widest stack belonged to a cache lookup.

![Illustrative flame graph of a column drop. The schema cache lookup takes more samples than tuple reconstruction, with a wide frame for reloading the schema.](/production-profile/flame-graph.svg)

_I used simplified labels and illustrative widths to recreate the comparison._

A wider frame means the profiler saw that function on the call stack more often. We were spending more time looking up the table schema than rebuilding tuples.

That made no sense to me. Jo and Sam live in different cities, but we only need to look up which field holds `city` once. How could we spend minutes fetching the schema for _one table_?

We traced the lookup and found a bug in our cache invalidation logic. We were accidentally invalidating the global cache for table schemas, so we kept reloading the same schema.

We fixed the bug in fewer than 100 lines of code. The same column drop took a few minutes, and we could go ahead with the launch.

We still rebuilt every row.

## Takeaways

- **Don't guess. Profile it.** I knew rebuilding tuples was expensive. I was guessing that it accounted for most of the time. That guess could have cost us weeks.
- **Make it easy for any engineer to profile an operation in any environment.** I'd like to be able to ask for a profile of the next column drop in production and let the tooling handle when to start and stop recording. I'd profile a lot more often if it were that easy.
