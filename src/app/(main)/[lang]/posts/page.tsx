import { getSeries } from "@/lib/series";
import PostListPage from "@/components/PostListPage";
import { getGeneratedPostListAsync } from "@/lib/generated-content";
import { SITE_CONFIG } from "@/lib/site-config";
import { LOCALES, isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const archives = {
  en: SITE_CONFIG.blog,
  zh: {
    title: "文章",
    description: "关于系统原理、开发工具和软件工程实践的文章与笔记。",
  },
};

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, description } = archives[lang];
  return { title: `${title} · ${SITE_CONFIG.copyrightName}`, description };
}

export default async function PostsPageByLanguage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const posts = await getGeneratedPostListAsync("posts", lang);

  return (
    <PostListPage
      language={lang}
      {...archives[lang]}
      posts={posts}
      series={await getSeries(lang, posts)}
      urlPrefix={`/${lang}/posts`}
    />
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
