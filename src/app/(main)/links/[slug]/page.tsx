import { hasLinkNotes } from "@/lib/link-notes";
import { notFound, redirect } from "next/navigation";
import LinkDetailPage from "@/components/LinkDetailPage";
import {
  getGeneratedLinksStaticParamsAsync,
  getGeneratedPostBySlugAsync,
} from "@/lib/generated-content";
import { LinkFrontmatter } from "@/lib/content/frontmatter";
import { MarkdownDocument } from "@/lib/content/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getLink(params: PageProps["params"]) {
  const { slug } = await params;

  const linkDocument = (await getGeneratedPostBySlugAsync(
    "links",
    "en",
    slug,
  )) as MarkdownDocument<LinkFrontmatter> | null;

  if (!linkDocument) {
    notFound();
  }
  return linkDocument;
}

export async function generateMetadata({ params }: PageProps) {
  const { frontmatter } = await getLink(params);
  return {
    title: `${frontmatter.title} · Xuanqi Li`,
    description: frontmatter.description,
  };
}

export default async function LinkPage({ params }: PageProps) {
  const linkDocument = await getLink(params);

  if (!hasLinkNotes(linkDocument.content) && linkDocument.frontmatter.url) {
    redirect(linkDocument.frontmatter.url);
  }

  return <LinkDetailPage link={linkDocument} />;
}

// Generate static params for all links
export async function generateStaticParams() {
  return await getGeneratedLinksStaticParamsAsync();
}
