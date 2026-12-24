import { getPublishedPosts } from "@/lib/generated-content";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function GET() {
  const posts = await getPublishedPosts();
  const { siteUrl, copyrightName, description } = SITE_CONFIG;
  const items = posts.map((post) => {
    const url = `${siteUrl}/en/posts/${encodeURIComponent(post.slug)}`;
    return `<item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(post.description ?? "")}</description>
      ${post.date ? `<pubDate>${new Date(post.date).toUTCString()}</pubDate>` : ""}
    </item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(copyrightName)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(description)}</description>
    <language>en</language>
    ${items.join("\n")}
  </channel>
</rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
