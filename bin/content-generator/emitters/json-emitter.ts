import { hasLinkNotes } from "../../../src/lib/link-notes.ts";
import fs from "fs/promises";
import { AUDIENCE_LEVEL_SCHEMA } from "../../../src/lib/content/audience-level.ts";
import path from "path";
import { toCanonicalSlug } from "../available-languages-decorator.ts";
import type {
  CollectionEmitter,
  GeneratedCollection,
  IndexListItem,
} from "../types.ts";

export class JsonCollectionEmitter implements CollectionEmitter {
  public readonly name = "json";

  async emit(
    collection: GeneratedCollection,
    outputDir: string,
  ): Promise<IndexListItem[]> {
    const indexItems: IndexListItem[] = [];

    for (const document of collection.documents) {
      const canonicalSlug = toCanonicalSlug(document.slug, document.language);
      const outputFilePath = path.join(
        outputDir,
        collection.id,
        document.language,
        `${canonicalSlug}.json`,
      );

      await fs.mkdir(path.dirname(outputFilePath), { recursive: true });
      await fs.writeFile(
        outputFilePath,
        JSON.stringify(
          {
            version: 1,
            collection: collection.id,
            slug: canonicalSlug,
            language: document.language,
            availableLanguages: document.availableLanguages ?? [],
            frontmatter: document.frontmatter,
            content: document.content,
            tocItems: document.tocItems ?? [],
          },
          null,
          2,
        ),
        "utf8",
      );

      indexItems.push({
        slug: canonicalSlug,
        title: String(document.frontmatter.title),
        visible: document.frontmatter.visible === true,
        date:
          typeof document.frontmatter.date === "string"
            ? document.frontmatter.date
            : "",
        language: document.language,
        availableLanguages: document.availableLanguages ?? [],
        description:
          typeof document.frontmatter.description === "string"
            ? document.frontmatter.description
            : undefined,
        image:
          typeof document.frontmatter.image === "string"
            ? document.frontmatter.image
            : undefined,
        tags: Array.isArray(document.frontmatter.tags)
          ? document.frontmatter.tags.filter(
              (tag): tag is string => typeof tag === "string",
            )
          : undefined,
        audience_level:
          collection.id === "posts"
            ? AUDIENCE_LEVEL_SCHEMA.parse(
                document.frontmatter.audience_level ?? "everyone",
              )
            : undefined,
        category:
          typeof document.frontmatter.category === "string"
            ? document.frontmatter.category
            : undefined,
        url:
          typeof document.frontmatter.url === "string"
            ? document.frontmatter.url
            : undefined,
        hasNotes:
          collection.id === "links"
            ? hasLinkNotes(document.content)
            : undefined,
        directLink:
          typeof document.frontmatter.directLink === "boolean"
            ? document.frontmatter.directLink
            : undefined,
      });
    }

    return indexItems;
  }
}
