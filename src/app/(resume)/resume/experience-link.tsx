import { ArrowUpRight, FileText, Github } from "lucide-react";
import { XPost } from "./x-post";

type ExperienceLinkProps = {
  source: string;
  format: string;
  title: string;
  url: string;
  description?: string;
  duration?: string;
};

export function ExperienceLink(props: ExperienceLinkProps) {
  const { source, format, title, url } = props;
  const postId = url.match(/^https:\/\/x\.com\/\w+\/status\/(\d+)/)?.[1];
  if (postId) return <XPost id={postId} {...props} />;

  const Icon = format === "GitHub" ? Github : FileText;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full items-start gap-3 rounded-xl border bg-card p-3 transition-colors hover:border-link/40 hover:bg-muted focus-visible:outline-link"
    >
      <Icon size={16} aria-hidden className="mt-0.5 shrink-0 text-link" />
      <span className="flex-1">
        <span className="block text-xs leading-5 text-muted-foreground">
          {source} · {format}
        </span>
        <span className="mt-1 block text-sm font-semibold group-hover:text-link">
          {title}
        </span>
      </span>
      <ArrowUpRight
        size={15}
        aria-hidden
        className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-link"
      />
      <span className="sr-only">Opens in a new tab</span>
    </a>
  );
}
