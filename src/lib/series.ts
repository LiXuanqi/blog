import { readFile } from "node:fs/promises";
import path from "node:path";
import yaml from "js-yaml";
import type { LanguageKey } from "./content/types";
import type { PostPreview } from "@/components/post-preview";

type Definition = {
  slug: string;
  posts: string[];
} & Record<LanguageKey, { title: string; description: string }>;

export async function getSeries(
  language: LanguageKey,
  posts: readonly PostPreview[],
) {
  const source = await readFile(
    path.join(process.cwd(), "content/series.yaml"),
    "utf8",
  );
  const definitions = yaml.load(source) as Definition[];
  const published = new Map(
    posts
      .filter((post) => post.visible && post.language === language)
      .map((post) => [post.slug, post]),
  );
  return definitions
    .map((def) => ({
      slug: def.slug,
      ...def[language],
      posts: def.posts.flatMap((slug) => published.get(slug) ?? []),
    }))
    .filter((series) => series.posts.length > 0);
}

export type Series = Awaited<ReturnType<typeof getSeries>>[number];
