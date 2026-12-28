import Link from "next/link";
import type { Series } from "@/lib/series";
import type { LanguageKey } from "@/lib/content/types";

function SeriesArt({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 64"
      className="w-20 shrink-0 text-link sm:w-24"
      fill="currentColor"
    >
      {slug === "algorithms" ? (
        <>
          {[21, 38, 12, 47, 28, 17, 34].map((height, i) => (
            <rect
              key={i}
              x={6 + i * 13}
              y={56 - height}
              width="9"
              height={height}
              rx="2"
              opacity={i === 2 || i === 3 ? 1 : 0.4}
            />
          ))}
          <path
            d="M36 34V13Q36 6 43 6H55m-5-4 5 4-5 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </>
      ) : (
        <g stroke="currentColor" strokeWidth="2">
          <path d="M12 32H50M50 12V52M50 12H88M50 52H88" fill="none" />
          <circle cx="12" cy="32" r="7" />
          <rect x="40" y="22" width="20" height="20" rx="4" />
          {[12, 52].map((y) => (
            <rect
              key={y}
              x="78"
              y={y - 7}
              width="18"
              height="14"
              rx="3"
              className="fill-muted"
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export function SeriesCards({
  series,
  language,
}: {
  series: Series[];
  language: LanguageKey;
}) {
  const chinese = language === "zh";
  return (
    <>
      <section className="mb-10">
        <h2 className="mb-4 font-serif text-2xl">
          {chinese ? "系列" : "Series"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {series.map(({ slug, title, posts }) => (
            <Link
              key={slug}
              href={`/${language}/series/${slug}`}
              className="group flex items-center gap-4 rounded-xl border border-border bg-muted/60 p-4 transition-colors hover:border-link only:col-span-full"
            >
              <SeriesArt slug={slug} />
              <div>
                <h3 className="font-serif text-xl font-medium group-hover:text-link">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {chinese
                    ? `${posts.length} 篇文章`
                    : `${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
                </p>
              </div>
              <span aria-hidden="true" className="ml-auto text-xl text-link">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <h2 className="mb-6 font-serif text-2xl">
        {chinese ? "全部文章" : "All posts"}
      </h2>
    </>
  );
}
