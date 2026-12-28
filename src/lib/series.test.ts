import { describe, expect, it } from "vitest";
import { getSeries } from "./series";

const sorting = {
  slug: "4-basic-sort-algorithms",
  title: "Sorting",
  date: "2018-11-25",
  language: "en",
  visible: true,
};
const union = { ...sorting, slug: "union-find", title: "Union Find" };
const kafka = { ...sorting, slug: "kafka", title: "Kafka" };

describe("getSeries", () => {
  it("preserves the curated order and skips drafts and standalone posts", async () => {
    const series = await getSeries("en", [
      union,
      { ...sorting, slug: "all-is-byte" },
      { ...kafka, visible: false },
      sorting,
    ]);
    expect(series).toMatchObject([
      { title: "Algorithms", posts: [sorting, union] },
    ]);
  });

  it("shows System Design once Kafka is published", async () => {
    expect(await getSeries("en", [kafka])).toMatchObject([
      { slug: "system-design", title: "System Design", posts: [kafka] },
    ]);
  });

  it("uses only available translations", async () => {
    const translated = { ...sorting, language: "zh", title: "排序" };
    expect(await getSeries("zh", [translated, sorting, union])).toMatchObject([
      { title: "算法", posts: [translated] },
    ]);
    expect(await getSeries("zh", [union])).toEqual([]);
  });
});
