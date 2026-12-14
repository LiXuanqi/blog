import PostDetailPage from "@/components/PostDetailPage";
import {
  getGeneratedPostBySlugAsync,
  getGeneratedStaticParamsAsync,
} from "@/lib/generated-content";
import { isLocale } from "@/lib/i18n";
import { buildPostMetadata } from "@/lib/post-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

async function getPost(params: PageProps["params"]) {
  const { slug, lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const post = await getGeneratedPostBySlugAsync("posts", lang, slug);
  if (!post) {
    notFound();
  }
  return { post, lang };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { post, lang } = await getPost(params);
  return buildPostMetadata({ ...post, language: lang });
}

export default async function PostPageByLanguage({ params }: PageProps) {
  const { post, lang } = await getPost(params);
  return <PostDetailPage post={post} locale={lang} />;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return await getGeneratedStaticParamsAsync("posts");
}
