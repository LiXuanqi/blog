import type { Metadata } from "next";
import Link from "next/link";
import { ProjectEntry } from "@/components/project-entry";
import { Desk } from "@/components/desk";
import HomeHero from "@/components/home-hero";
import { PostEntry } from "@/components/ManifestEntryList";
import { formatContentDate } from "@/lib/format-content-date";
import {
  getGeneratedPostListAsync,
  getPublishedPosts,
} from "@/lib/generated-content";
import { getProjects } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.copyrightName} — Software Engineer`,
  description: SITE_CONFIG.description,
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default async function Home() {
  const [posts, projects, links] = await Promise.all([
    getPublishedPosts(),
    getProjects(),
    getGeneratedPostListAsync("links", "en"),
  ]);
  function resource(slug: string, label: string) {
    const url = links.find((link) => link.visible && link.slug === slug)?.url;
    return url ? (
      <a className="text-link underline underline-offset-4" href={url}>
        {label}
      </a>
    ) : (
      label
    );
  }
  const featured = posts.find(
    (post) => post.slug === SITE_CONFIG.featuredPostSlug,
  );
  const recent = posts.filter((post) => post !== featured).slice(0, 4);
  const selectedProjects = projects.filter((project) => project.featured);

  return (
    <div className="blog-column blog-index home-page space-y-12 sm:space-y-16">
      <HomeHero />

      {featured && (
        <section className="space-y-5">
          <h2>Selected writing</h2>
          <PostEntry post={featured} urlPrefix="/en/posts" heading="h3" />
        </section>
      )}

      {recent.length > 0 && (
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2>{featured === posts[0] ? "More writing" : "Latest writing"}</h2>
            <Link
              href="/en/posts"
              className="text-sm font-medium text-link underline-offset-4 hover:underline"
            >
              All writing →
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {recent.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/en/posts/${post.slug}`}
                  className="flex items-baseline justify-between gap-4 py-3 font-serif text-xl hover:text-link"
                >
                  {post.title}
                  {post.date && (
                    <time dateTime={post.date}>
                      {formatContentDate(post.date)}
                    </time>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {selectedProjects.length > 0 && (
        <section>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2>Things I’ve built</h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-link underline-offset-4 hover:underline"
            >
              All projects →
            </Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-2 md:gap-10">
            {selectedProjects.map((project) => (
              <li key={project.id}>
                <ProjectEntry project={project} compact />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-3 border-t border-border pt-8">
        <h2>Lately</h2>
        <p className="leading-7 text-muted-foreground">
          I’ve been exploring how{" "}
          {resource("cmu-15-445-645", "databases choose a query plan")} and how{" "}
          {resource(
            "deep-dive-into-llms-like-chatgpt",
            "language models generate their next token",
          )}
          . I keep{" "}
          <Link
            href="/links"
            className="text-link underline underline-offset-4"
          >
            a reading list
          </Link>{" "}
          of the courses, talks, and articles I find along the way.
        </p>
      </section>
      <div className="space-y-4 text-center">
        <Desk />
        <p className="font-mono text-xs leading-5 text-muted-foreground">
          <span className="dark:hidden">
            All systems operational. Walk pending.
          </span>
          <span className="hidden dark:inline">
            Night shift. Reviewer in sleep mode.
          </span>
        </p>
      </div>
    </div>
  );
}
