import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background text-sm text-muted-foreground print:hidden">
      <div className="blog-column flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE_CONFIG.copyrightName}
        </p>
        <nav aria-label="More about Xuanqi" className="flex items-center gap-6">
          <Link
            className="hover:text-link hover:underline underline-offset-4"
            href="/changelog"
          >
            Changelog
          </Link>
          <a
            href={SITE_CONFIG.contact.social.github}
            className="rounded-sm underline-offset-4 hover:text-link hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.contact.social.linkedin}
            className="rounded-sm underline-offset-4 hover:text-link hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
