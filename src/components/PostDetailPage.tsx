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
import Image from "next/image";
import Link from "next/link";
import { AUDIENCE_LEVEL_LABELS } from "@/lib/content/audience-level";
import { ArrowLeft } from "lucide-react";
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
  const backText = chinese ? "返回文章列表" : "Back to Posts";
  const audienceLabels = chinese
    ? {
        everyone: "适合所有人",
        beginner: "入门",
        intermediate: "进阶",
        advanced: "高级",
      }
    : AUDIENCE_LEVEL_LABELS;
  const contentsLabel = chinese ? "文章目录" : "On this page";
  const coverImage = frontmatter.image;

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
    <div className="px-6 pb-12 pt-5 sm:pt-8">
      <article
        lang={post.language}
        className={`post-reading grid grid-cols-[1fr_minmax(0,650px)_1fr] ${tocItems.length ? "lg:grid-cols-[minmax(0,1fr)_650px_minmax(17rem,1fr)]" : ""}`}
      >
        <header className="col-start-2 min-w-0 mb-1 border-b border-border pb-3 sm:mb-8 sm:pb-6">
          <div className="mb-3 sm:mb-5 flex items-center justify-between gap-4">
            <Link
              href={backUrl}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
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
            <h1 className="font-serif text-3xl font-semibold leading-[1.15] text-balance text-foreground sm:text-[2.5rem]">
              {frontmatter.title}
            </h1>
            {frontmatter.description && (
              <p className="text-base leading-6 sm:text-lg sm:leading-relaxed text-muted-foreground">
                {frontmatter.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
              <span>{formattedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>
                <span className="sr-only">
                  {chinese ? "适合读者：" : "Audience: "}
                </span>
                {audienceLabels[frontmatter.audience_level ?? "everyone"]}
              </span>
              {showDraftBanner && (
                <Badge variant="outline" className="text-muted-foreground">
                  {chinese ? "草稿，尚未发布" : "Draft - not published"}
                </Badge>
              )}
            </div>
          </div>
          {coverImage && (
            <Image
              src={coverImage}
              alt={frontmatter.title}
              width={1536}
              height={1024}
              sizes="(min-width: 640px) 480px, 240px"
              priority
              className="mx-auto mt-4 h-auto w-60 max-w-full rounded-xl sm:mt-6 sm:w-[480px]"
            />
          )}
        </header>

        <div className="col-start-2 min-w-0">
          <TableOfContents
            items={tocItems}
            label={contentsLabel}
            variant="mobile"
          />
          <div className="article-content font-sans">{content}</div>
          {!!frontmatter.tags?.length && (
            <footer className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
              {frontmatter.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </footer>
          )}
        </div>
        {tocItems.length > 0 && (
          <aside className="hidden lg:block lg:col-start-3 lg:row-start-2 lg:ml-16 lg:w-52">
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
