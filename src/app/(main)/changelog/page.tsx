import Link from "next/link";
import { PawPrint } from "lucide-react";
import Hero from "@/components/hero";
import { DogButton } from "@/components/mascot";

export const metadata = { title: "Changelog · Xuanqi Li" };

const milestones = [
  {
    date: "2026-02",
    title: "Joined OpenAI",
    note: "Started working on the API team. Wrote the first version of the OpenAI Terraform provider. Now even my configuration has a review process.",
  },
  {
    date: "2024-04",
    title: "Joined Airtable",
    note: "Helped build a relational database from scratch. Removed the word “just” from “just drop the table.”",
  },
  {
    date: "2021-08",
    title: "Joined LinkedIn",
    note: "Built tools for millions of businesses. Got a lot more curious about what happens after someone clicks Follow.",
  },
  {
    date: "2020-01",
    title: "Returned to Yelp",
    note: "Started my first full-time engineering job. Learned that “on call” is a remarkably literal job description.",
  },
  {
    date: "2019-05",
    title: "Interned at Yelp",
    note: "A mentor asked whether I’d considered using tempfile. Years later, I’m still writing about that code review.",
    link: "/en/posts/lessons-from-the-best-code-reviewers",
  },
];

export default function Changelog() {
  return (
    <div className="blog-column blog-index">
      <Hero
        title="Changelog"
        content="Personal release notes. A few breaking changes, no rollbacks."
      />
      <ol className="divide-y divide-border">
        {milestones.map(({ date, title, note, link }) => (
          <li
            key={date}
            className="grid items-baseline gap-2 py-7 first:pt-0 sm:grid-cols-[7rem_1fr]"
          >
            <time dateTime={date}>{date.replace("-", ".")}</time>
            <div>
              <h2 className="font-serif text-2xl font-medium">{title}</h2>
              <p className="mt-1 leading-7 text-muted-foreground">{note}</p>
              {link && (
                <Link
                  className="mt-2 inline-block text-sm text-link hover:underline"
                  href={link}
                >
                  Read the essay →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm">
        <Link href="/resume" className="text-link hover:underline">
          View résumé →
        </Link>
        <DogButton className="inline-flex items-center gap-2 text-muted-foreground hover:text-link">
          <PawPrint size={15} aria-hidden />
          Reviewed by the dog
        </DogButton>
      </div>
    </div>
  );
}
