"use client";

import { usePathname } from "next/navigation";
import { ScrollHeader } from "./scroll-header";
import Link from "next/link";
import { NavDog } from "./mascot";
import { ThemeSelector } from "@/components/ui/theme-selector";
import { SITE_CONFIG } from "@/lib/site-config";

const domain = SITE_CONFIG.siteTitle.toLowerCase();
const suffixIndex = domain.lastIndexOf(".");

export default function NavHeader() {
  return (
    <ScrollHeader>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main navigation"
        className="blog-column grid h-full grid-cols-[minmax(0,1fr)_auto] items-center sm:flex sm:justify-between"
      >
        <div className="flex items-center gap-1.5">
          <NavDog />
          <Link
            href="/"
            aria-label={`${domain} — home`}
            className="flex w-fit items-center gap-2 rounded-md hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span className="font-mono text-lg font-medium tracking-tight">
              {domain.slice(0, suffixIndex)}
              <span className="text-link">{domain.slice(suffixIndex)}</span>
            </span>
          </Link>
        </div>
        <div className="col-span-2 row-start-2 min-w-0 sm:ml-auto sm:mr-6">
          <NavTabs />
        </div>
        <div className="col-start-2 row-start-1 justify-self-end">
          <ThemeSelector />
        </div>
      </nav>
    </ScrollHeader>
  );
}

function NavTabs() {
  const pathname = usePathname();
  const chinese = pathname.startsWith("/zh/");
  return (
    <div className="flex items-center justify-between gap-1 sm:justify-start">
      {SITE_CONFIG.navigation.map(({ text, url }) => {
        const writing = url === "/posts";
        const href = writing ? (chinese ? "/zh/posts" : "/en/posts") : url;
        const current =
          pathname === href
            ? "page"
            : pathname.startsWith(href + "/")
              ? "location"
              : undefined;
        return (
          <Link
            key={url}
            href={href}
            aria-current={current}
            className="inline-flex h-11 items-center rounded-sm px-1.5 text-sm font-medium text-foreground/80 underline-offset-8 transition-colors hover:text-link aria-[current]:text-link aria-[current]:underline focus-visible:outline-2 focus-visible:outline-ring sm:h-9 sm:px-4"
          >
            {writing && chinese ? <span lang="zh">文章</span> : text}
          </Link>
        );
      })}
    </div>
  );
}
