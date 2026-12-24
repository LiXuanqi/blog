import { describe, expect, it } from "vitest";
import { buildPostMetadata } from "./post-metadata";

const frontmatter = {
  title: "Sorting Algorithms",
  date: "2018-11-25",
  visible: true,
  description: "Four algorithms with examples.",
  image: "/blog-covers/4-basic-sort-algorithms-cover.png",
};

describe("buildPostMetadata", () => {
  it("uses article-specific search and sharing metadata", () => {
    const metadata = buildPostMetadata({
      slug: "sorting",
      language: "en",
      frontmatter,
    });
    const canonical = "https://www.xuanqi.dev/en/posts/sorting";
    const image =
      "https://www.xuanqi.dev/blog-covers/4-basic-sort-algorithms-cover.png";

    expect(metadata).toMatchObject({
      title: "Sorting Algorithms | Xuanqi.dev",
      description: frontmatter.description,
      alternates: { canonical },
      openGraph: {
        type: "article",
        title: frontmatter.title,
        description: frontmatter.description,
        url: canonical,
        locale: "en_US",
        images: [{ url: image }],
      },
      twitter: { card: "summary_large_image", images: [image] },
    });
    expect(metadata.alternates?.languages).toBeUndefined();
  });

  it("keeps the share card separate from the archive illustration", () => {
    const metadata = buildPostMetadata({
      slug: "sorting",
      language: "en",
      frontmatter: {
        ...frontmatter,
        image: "/sorting.webp",
        socialImage: "/share.png",
      },
    });
    const image = { url: "https://www.xuanqi.dev/share.png" };
    expect(metadata.openGraph?.images).toEqual([image]);
    expect(metadata.twitter?.images).toEqual([image.url]);
  });

  it("uses a self-canonical URL and advertises only available translations", () => {
    const metadata = buildPostMetadata({
      slug: "sorting",
      language: "zh",
      availableLanguages: ["en", "zh"],
      frontmatter,
    });
    expect(metadata.alternates).toEqual({
      canonical: "https://www.xuanqi.dev/zh/posts/sorting",
      languages: {
        en: "https://www.xuanqi.dev/en/posts/sorting",
        zh: "https://www.xuanqi.dev/zh/posts/sorting",
      },
    });
    expect(metadata.openGraph?.locale).toBe("zh_CN");
  });

  it("uses a branded sharing image and nonempty description when omitted", () => {
    const { title, date, visible } = frontmatter;
    const metadata = buildPostMetadata({
      slug: "sorting",
      language: "en",
      frontmatter: { title, date, visible },
    });
    expect(metadata.description).toBe(title);
    expect(metadata.twitter?.images).toEqual([
      "https://www.xuanqi.dev/logo.png",
    ]);
  });
});
