import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/hero";
import { ManifestEntryList } from "@/components/ManifestEntryList";
import { getPublishedPosts } from "@/lib/generated-content";
import { getSeries } from "@/lib/series";
import { LOCALES, isLocale } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const routes = await Promise.all(
    LOCALES.map(async (lang) => {
      const series = await getSeries(lang, await getPublishedPosts(lang));
      return series.map(({ slug }) => ({ lang, slug }));
    }),
  );
  return routes.flat();
}

const findSeries = cache(async (lang: string, slug: string) => {
  if (!isLocale(lang)) notFound();
  const series = await getSeries(lang, await getPublishedPosts(lang));
  return series.find((item) => item.slug === slug) ?? notFound();
});

export async function generateMetadata({ params }: PageProps) {
  const { lang, slug } = await params;
  const { title, description } = await findSeries(lang, slug);
  return { title: `${title} · ${SITE_CONFIG.copyrightName}`, description };
}

export default async function SeriesPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const series = await findSeries(lang, slug);
  const archive = `/${lang}/posts`;
  return (
    <div className="blog-column blog-index" lang={lang}>
      <Link
        href={archive}
        className="mb-6 inline-block text-sm text-link underline-offset-4 hover:underline"
      >
        ← {lang === "zh" ? "返回文章列表" : "All writing"}
      </Link>
      <Hero title={series.title} content={series.description} />
      <ManifestEntryList posts={series.posts} urlPrefix={archive} />
    </div>
  );
}
