import type { Metadata } from "next";
import type { BlogFrontmatter } from "@/lib/content/frontmatter";
import type { LanguageKey, MarkdownDocument } from "@/lib/content/types";
import { SITE_CONFIG } from "@/lib/site-config";

type PostMetadataInput = Pick<
  MarkdownDocument<BlogFrontmatter>,
  "slug" | "language" | "availableLanguages" | "frontmatter"
>;

const OPEN_GRAPH_LOCALE = { en: "en_US", zh: "zh_CN" } as const;

function articleUrl(slug: string, language: LanguageKey): string {
  return new URL(
    `/${language}/posts/${encodeURIComponent(slug)}`,
    SITE_CONFIG.siteUrl,
  ).href;
}

export function buildPostMetadata({
  slug,
  language,
  availableLanguages = [],
  frontmatter,
}: PostMetadataInput): Metadata {
  const { title, date } = frontmatter;
  const description = frontmatter.description?.trim() || title;
  const image = new URL(
    frontmatter.socialImage?.trim() ||
      frontmatter.image?.trim() ||
      SITE_CONFIG.assets.logo,
    SITE_CONFIG.siteUrl,
  ).href;
  const canonical = articleUrl(slug, language);
  const languages = Array.from(new Set([language, ...availableLanguages]));

  return {
    title: `${title} | ${SITE_CONFIG.siteTitle}`,
    description,
    alternates: {
      canonical,
      ...(languages.length > 1 && {
        languages: Object.fromEntries(
          languages.map((locale) => [locale, articleUrl(slug, locale)]),
        ),
      }),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.siteTitle,
      locale: OPEN_GRAPH_LOCALE[language],
      publishedTime: date,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
