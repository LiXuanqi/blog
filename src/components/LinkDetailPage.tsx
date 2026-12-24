import Image from "next/image";
import { formatContentDate } from "@/lib/format-content-date";
import { remarkHeadings } from "@/lib/remark-headings";
import type { TocItem } from "@/lib/toc";
import { MDX_COMPONENTS } from "@/components/mdx-components";
import { TableOfContents } from "@/components/table-of-contents";
import { Badge } from "@/components/ui/badge";
import { compileMDX } from "next-mdx-remote/rsc";
import { remarkTableLabels } from "@/lib/remark-table-labels";
import remarkGfm from "remark-gfm";
import rehypeShiki from "@shikijs/rehype";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { MarkdownDocument } from "@/lib/content/types";
import { LinkFrontmatter } from "@/lib/content/frontmatter";

interface LinkDetailPageProps {
  link: MarkdownDocument<LinkFrontmatter>;
}

export default async function LinkDetailPage({ link }: LinkDetailPageProps) {
  const { frontmatter } = link;

  const tocItems: TocItem[] = [];
  const showDraftBanner =
    process.env.NODE_ENV !== "production" && frontmatter.visible === false;

  const { content } = await compileMDX({
    source: link.content,
    components: MDX_COMPONENTS,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkTableLabels, remarkHeadings(tocItems)],
        rehypePlugins: [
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
                "sql",
                "dockerfile",
              ],
            },
          ],
        ],
      },
    },
  });

  return (
    <div className="px-5 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="reading-grid">
        <article className="col-start-2 min-w-0">
          <header className="mb-8 border-b border-border pb-8">
            <Link
              href="/links"
              className="mb-6 inline-flex items-center gap-2 text-sm text-link hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Links
            </Link>
            <p className="mb-3 font-mono text-xs text-muted-foreground">
              My notes
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-balance sm:text-5xl">
              {frontmatter.title}
            </h1>
            {showDraftBanner && (
              <Badge variant="destructive" className="mt-3">
                Draft - not published
              </Badge>
            )}
            {frontmatter.description && (
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {frontmatter.description}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
              {frontmatter.category && <span>{frontmatter.category}</span>}
              {frontmatter.date && frontmatter.category && (
                <span aria-hidden>·</span>
              )}
              {frontmatter.date && (
                <time dateTime={frontmatter.date}>
                  {formatContentDate(frontmatter.date)}
                </time>
              )}
            </div>
            {frontmatter.url && (
              <a
                href={frontmatter.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-link underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
              >
                Open original source
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </header>
          {frontmatter.image && (
            <div className="relative mb-8 aspect-video overflow-hidden rounded-lg border border-border">
              <Image
                src={frontmatter.image}
                alt={frontmatter.title}
                fill
                sizes="(min-width: 768px) 680px, 100vw"
                className="object-contain"
              />
            </div>
          )}
          <TableOfContents items={tocItems} variant="mobile" />
          <div className="article-content min-w-0 font-sans">{content}</div>
          <footer className="mt-12 border-t border-border pt-6">
            <Link
              href="/links"
              className="inline-flex items-center gap-2 text-sm text-link hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Explore more links
            </Link>
          </footer>
        </article>
        {tocItems.length > 0 && (
          <aside>
            <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
              <TableOfContents items={tocItems} variant="sidebar" />
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
