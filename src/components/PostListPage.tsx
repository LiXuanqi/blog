import { SeriesCards } from "./SeriesCards";
import type { Series } from "@/lib/series";
import Link from "next/link";
import Hero from "@/components/hero";
import { ManifestEntryList } from "@/components/ManifestEntryList";
import type { PostPreview } from "@/components/post-preview";
import type { LanguageKey } from "@/lib/content/types";

interface PostListPageProps {
  series?: Series[];
  title: string;
  description: string;
  posts: ReadonlyArray<PostPreview>;
  urlPrefix?: string;
  language?: LanguageKey;
}

export default function PostListPage({
  series = [],
  title,
  description,
  posts,
  urlPrefix,
  language = "en",
}: PostListPageProps) {
  const chinese = language === "zh";
  const alternate = chinese ? "en" : "zh";
  const algorithmSlugs = new Set(
    series
      .find((item) => item.slug === "algorithms")
      ?.posts.map((post) => post.slug),
  );
  const published = posts.filter(
    (post) => post.visible !== false && !algorithmSlugs.has(post.slug),
  );
  const drafts = posts.filter((post) => post.visible === false);
  const years = [...new Set(published.map((post) => post.date.slice(0, 4)))];
  return (
    <div className="blog-column blog-index" lang={language}>
      <Hero
        title={title}
        content={description}
        action={
          <Link
            className="py-2 text-sm text-link underline-offset-4 hover:underline"
            href={`/${alternate}/posts`}
            lang={alternate}
            hrefLang={alternate}
          >
            {chinese ? "English" : "中文"}
          </Link>
        }
      />
      {series.length > 0 && <SeriesCards series={series} language={language} />}
      {series.length > 0 && published.length > 0 && (
        <h2 className="mb-6 font-serif text-2xl">
          {chinese ? "全部文章" : "All posts"}
        </h2>
      )}
      {published.length === 0 ? null : published.length >= 8 &&
        years.length > 1 ? (
        years.map((year) => (
          <section key={year}>
            <h2 className="mb-5 border-b border-border pb-2 font-serif text-3xl">
              {year}
            </h2>
            <ManifestEntryList
              posts={published.filter((post) => post.date.startsWith(year))}
              urlPrefix={urlPrefix}
              heading="h3"
            />
          </section>
        ))
      ) : (
        <ManifestEntryList
          posts={published}
          heading={series.length ? "h3" : "h2"}
          urlPrefix={urlPrefix}
        />
      )}
      {drafts.length > 0 && (
        <details className="mt-6 border-t border-border">
          <summary className="cursor-pointer py-5 text-sm text-muted-foreground hover:text-link">
            {chinese ? "本地草稿" : "Local drafts"} ({drafts.length})
          </summary>
          <ManifestEntryList posts={drafts} urlPrefix={urlPrefix} />
        </details>
      )}
    </div>
  );
}
