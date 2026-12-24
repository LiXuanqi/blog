import Hero from "@/components/hero";
import { Metadata } from "next";
import { LinkEntryList } from "@/components/LinkEntryList";
import { getGeneratedPostListAsync } from "@/lib/generated-content";

export const metadata: Metadata = {
  title: "Links · Xuanqi Li",
  description: "Things I’ve read, watched, and found worth keeping.",
};

export default async function LinksPage() {
  const links = await getGeneratedPostListAsync("links", "en");

  return (
    <div className="blog-column blog-index">
      <Hero
        title="Links"
        content="A reading list, a few favorite tools, and notes worth revisiting."
      />
      <LinkEntryList posts={links} />
    </div>
  );
}
