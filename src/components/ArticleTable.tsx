"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ArticleTable({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const region = container.current;
    const table = region?.querySelector("table");
    if (!region || !table) return;

    const updateShadow = () => {
      region.toggleAttribute("data-scrolled", region.scrollLeft > 0);
    };
    region.addEventListener("scroll", updateShadow, { passive: true });
    const observer = new ResizeObserver(() => {
      const overflowing = region.scrollWidth > region.clientWidth;
      region.toggleAttribute("data-overflow", overflowing);
      updateShadow();
      region.tabIndex = overflowing ? 0 : -1;
    });
    observer.observe(region);
    observer.observe(table);
    return () => {
      observer.disconnect();
      region.removeEventListener("scroll", updateShadow);
    };
  }, []);

  return (
    <div
      ref={container}
      role="region"
      aria-label={label}
      tabIndex={0}
      className="article-table my-7 overflow-x-auto rounded-lg border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
    >
      {children}
    </div>
  );
}
