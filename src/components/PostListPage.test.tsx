import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { getSeries } from "@/lib/series";
import PostListPage from "./PostListPage";

const sorting = {
  slug: "4-basic-sort-algorithms",
  title: "Sorting",
  date: "2018-11-25",
  language: "en",
  visible: true,
};

describe("PostListPage", () => {
  beforeAll(() => {
    vi.stubGlobal("React", React);
  });
  afterAll(() => {
    vi.unstubAllGlobals();
  });

  it("lists Algorithms only as a series and keeps other series posts in All posts", async () => {
    const posts = [sorting, { ...sorting, slug: "kafka", title: "Kafka" }];
    const html = renderToStaticMarkup(
      <PostListPage
        title="Posts"
        description=""
        posts={posts}
        series={await getSeries("en", posts)}
      />,
    );
    expect(html).toContain("/en/series/algorithms");
    expect(html).not.toContain("/posts/4-basic-sort-algorithms");
    expect(html).toContain("All posts");
    expect(html).toContain("/posts/kafka");
  });

  it("omits the empty archive when only the Algorithms series is available", async () => {
    const posts = [{ ...sorting, language: "zh" }];
    const html = renderToStaticMarkup(
      <PostListPage
        language="zh"
        title="文章"
        description=""
        posts={posts}
        series={await getSeries("zh", posts)}
      />,
    );
    expect(html).toContain("/zh/series/algorithms");
    expect(html).not.toContain("全部文章");
    expect(html).not.toContain("<ul");
  });
});
