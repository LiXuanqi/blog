import Link from "next/link";
import type { MarkdownDocument } from "@/lib/content/types";

type LanguageSwitcherProps = Pick<
  MarkdownDocument,
  "slug" | "language" | "availableLanguages"
>;

export function LanguageSwitcher({
  slug,
  language,
  availableLanguages,
}: LanguageSwitcherProps) {
  const alternate = availableLanguages?.find((locale) => locale !== language);
  if (!alternate) return null;

  return (
    <Link
      href={`/${alternate}/posts/${encodeURIComponent(slug)}`}
      lang={alternate}
      hrefLang={alternate}
      className="-my-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline underline-offset-4"
    >
      {alternate === "zh" ? "中文" : "English"}
    </Link>
  );
}
