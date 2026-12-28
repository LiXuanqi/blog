import { getSeries } from "@/lib/series";
import { createMdxComponents } from "@/components/mdx-components";
import { TableOfContents } from "@/components/table-of-contents";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Badge } from "@/components/ui/badge";
import { compileMDX } from "next-mdx-remote/rsc";
import { remarkTableLabels } from "@/lib/remark-table-labels";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeShiki from "@shikijs/rehype";
import rehypeKatex from "rehype-katex";
import { getPublishedPosts } from "@/lib/generated-content";
import Link from "next/link";
import { AUDIENCE_LEVEL_LABELS } from "@/lib/content/audience-level";
import { DogButton } from "./mascot";
import { ArrowLeft, Bone } from "lucide-react";
import { MarkdownDocument } from "@/lib/content/types";
import { formatContentDate } from "@/lib/format-content-date";
import { BlogFrontmatter } from "@/lib/content/frontmatter";

import { remarkHeadings } from "@/lib/remark-headings";
import type { TocItem } from "@/lib/toc";

interface PostDetailPageProps {
  post: MarkdownDocument<BlogFrontmatter>;
  locale?: string;
}

export default async function PostDetailPage({
  post,
  locale,
}: PostDetailPageProps) {
  const { frontmatter } = post;
  const tocItems: TocItem[] = [];
  const showDraftBanner =
    process.env.NODE_ENV !== "production" && frontmatter.visible === false;
  const formattedDate = formatPostDate(frontmatter.date, locale);
  const readingTime = getReadingTimeLabel(
    post.readingTime,
    post.content,
    locale,
  );

  const backBaseUrl = "/posts";
  const backUrl = locale ? `/${locale}${backBaseUrl}` : backBaseUrl;
  const chinese = post.language === "zh";
  const backText = chinese ? "返回文章列表" : "All writing";
  const audienceLabels = chinese
    ? {
        everyone: "适合所有人",
        beginner: "入门",
        intermediate: "进阶",
        advanced: "高级",
      }
    : AUDIENCE_LEVEL_LABELS;
  const contentsLabel = chinese ? "文章目录" : "On this page";
  const audience = frontmatter.audience_level;
  const published = await getPublishedPosts(post.language);
  const series = (await getSeries(post.language, published)).find((item) =>
    item.posts.some((entry) => entry.slug === post.slug),
  );
  const related = series?.posts.filter((entry) => entry.slug !== post.slug);
  const seriesUrl = series && `/${post.language}/series/${series.slug}`;
  const index = published.findIndex((entry) => entry.slug === post.slug);
  const next = index >= 0 ? published[index + 1] : undefined;

  const { content } = await compileMDX({
    source: post.content,
    components: createMdxComponents(post.language),
    options: {
      mdxOptions: {
        // Github markdown flavor + math support
        remarkPlugins: [
          remarkGfm,
          remarkTableLabels,
          remarkMath,
          remarkHeadings(tocItems),
        ],
        rehypePlugins: [
          // Math rendering
          rehypeKatex,
          // Code highlight
          [
            rehypeShiki,
            {
              themes: {
                light: "github-light",
                dark: "github-dark",
              },
              langs: [
                "javascript",
                "typescript",
                "jsx",
                "tsx",
                "css",
                "html",
                "json",
                "markdown",
                "bash",
                "python",
                "go",
                "rust",
                "java",
                "yaml",
                "toml",
                "sql",
                "dockerfile",
              ],
              inline: "tailing-curly-colon",
              transformers: [
                {
                  name: "add-copy-button",
                  pre(
                    this: { options: { lang: string } },
                    node: { properties: Record<string, unknown> },
                  ) {
                    // Add data attributes for copy functionality
                    node.properties["data-code-block"] = true;
                    node.properties["data-language"] = this.options.lang;
                  },
                },
              ],
            },
          ],
        ],
      },
    },
  });

  return (
    <div className="px-5 pb-20 pt-8 sm:px-6 sm:pt-12">
      <article lang={post.language} className="post-reading reading-grid">
        <header className="col-start-2 min-w-0 mb-6 border-b border-border pb-6 sm:mb-10 sm:pb-8">
          <div className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
            <Link
              href={backUrl}
              className="inline-flex items-center gap-2 text-sm text-link transition-colors hover:underline underline-offset-4"
            >
              <ArrowLeft className="size-4" />
              {backText}
            </Link>
            <LanguageSwitcher
              slug={post.slug}
              language={post.language}
              availableLanguages={post.availableLanguages}
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-balance sm:text-5xl">
              {frontmatter.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs text-muted-foreground">
              <span>{formattedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTime}</span>
              {audience && audience !== "everyone" && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{audienceLabels[audience]}</span>
                </>
              )}
              {series && seriesUrl && (
                <Link href={seriesUrl} className="text-link hover:underline">
                  {chinese ? `${series.title}系列` : `${series.title} series`}
                </Link>
              )}
              {showDraftBanner && (
                <Badge variant="outline" className="text-muted-foreground">
                  {chinese ? "草稿，尚未发布" : "Draft - not published"}
                </Badge>
              )}
            </div>
          </div>
        </header>

        <div className="col-start-2 min-w-0">
          <TableOfContents
            items={tocItems}
            label={contentsLabel}
            variant="mobile"
          />
          <div className="article-content font-sans">{content}</div>
          <footer className="mt-12 space-y-6 border-t border-border pt-7">
            {series && seriesUrl && related?.length ? (
              <nav>
                <h2 className="mb-2 text-sm text-muted-foreground">
                  {chinese ? "本系列更多文章" : "More in this series"} ·{" "}
                  <Link href={seriesUrl} className="text-link hover:underline">
                    {series.title}
                  </Link>
                </h2>
                <ul className="space-y-2">
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`${backUrl}/${entry.slug}`}
                        className="font-serif text-2xl leading-tight hover:text-link"
                      >
                        {entry.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : (
              next && (
                <div>
                  <p className="mb-2 text-sm text-muted-foreground">
                    {chinese ? "继续阅读" : "Read next"}
                  </p>
                  <Link
                    href={`${backUrl}/${next.slug}`}
                    className="font-serif text-2xl leading-tight hover:text-link"
                  >
                    {next.title} →
                  </Link>
                </div>
              )
            )}
            <div className="flex flex-wrap justify-between gap-4 text-sm text-link underline-offset-4">
              <Link href={backUrl} className="hover:underline">
                ← {backText}
              </Link>
              <DogButton
                action="treat"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Bone size={16} aria-hidden />
                {chinese ? "给小狗一块零食" : "Treat the reviewer"}
              </DogButton>
              <a href="/rss.xml" className="hover:underline">
                {chinese ? "订阅英文文章 RSS" : "Follow via RSS"}
              </a>
            </div>
          </footer>
        </div>
        {tocItems.length > 0 && (
          <aside className="lg:row-start-2">
            <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
              <TableOfContents
                items={tocItems}
                label={contentsLabel}
                variant="sidebar"
              />
            </div>
          </aside>
        )}
      </article>
    </div>
  );
}

function formatPostDate(date: string, locale?: string): string {
  const formatterLocale = locale === "zh" ? "zh-CN" : "en-US";

  return formatContentDate(date, formatterLocale, "long");
}

function getReadingTimeLabel(
  readingTime: number | undefined,
  content: string,
  locale?: string,
): string {
  const minutes = readingTime ?? estimateReadingTimeMinutes(content);

  if (locale === "zh") {
    return `${minutes} 分钟阅读`;
  }

  return `${minutes} min read`;
}

function estimateReadingTimeMinutes(content: string): number {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ");
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}
