import Image from "next/image";
import Link from "next/link";
import { formatContentDate } from "@/lib/format-content-date";
import type { PostPreview } from "@/components/post-preview";

export function PostEntry({
  post,
  urlPrefix = "/posts",
  heading: Heading = "h2",
}: {
  post: PostPreview;
  urlPrefix?: string;
  heading?: "h2" | "h3";
}) {
  return (
    <Link
      href={`${urlPrefix}/${post.slug}`}
      className="group flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7"
    >
      {post.image && (
        <Image
          src={post.image}
          alt=""
          width={480}
          height={320}
          sizes="(min-width: 640px) 232px, 100vw"
          className="aspect-3/2 w-full shrink-0 rounded-lg object-cover sm:w-58"
        />
      )}
      <div className="space-y-2">
        {post.visible === false && (
          <span className="font-mono text-xs text-link">
            {post.language === "zh" ? "草稿" : "Draft"}
          </span>
        )}
        <Heading className="text-balance font-serif text-2xl leading-tight font-medium tracking-tight group-hover:text-link sm:text-[1.625rem]">
          {post.title}
        </Heading>
        {post.description && (
          <p className="line-clamp-3 text-[0.9375rem] leading-6 text-muted-foreground">
            {post.description}
          </p>
        )}
        {post.date && (
          <time className="block pt-1" dateTime={post.date}>
            {formatContentDate(
              post.date,
              post.language === "zh" ? "zh-CN" : "en-US",
            )}
          </time>
        )}
      </div>
    </Link>
  );
}

export function ManifestEntryList({
  posts,
  urlPrefix,
  heading,
}: {
  posts: readonly PostPreview[];
  heading?: "h2" | "h3";
  urlPrefix?: string;
}) {
  return (
    <ul className="divide-y divide-border">
      {posts.map((post) => (
        <li key={post.slug} className="py-8 first:pt-0">
          <PostEntry post={post} urlPrefix={urlPrefix} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
