"use client";

import { useState, useEffect, useId } from "react";
import { ChevronDown } from "lucide-react";
import { TocItem } from "@/lib/toc";

interface TableOfContentsProps {
  items: TocItem[];
  label?: string;
  variant?: "sidebar" | "mobile";
}

export function TableOfContents({
  items,
  label = "On this page",
  variant = "sidebar",
}: TableOfContentsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeId, setActiveId] = useState("");
  const navId = useId();

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.url.slice(1)))
      .filter((element): element is HTMLElement => !!element);
    if (!headings.length) return;
    let frame = 0;
    const update = () => {
      const offset = window.matchMedia("(min-width: 640px)").matches
        ? 100
        : 120;
      let current: HTMLElement | undefined;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= offset) current = heading;
        else break;
      }
      setActiveId(current?.id ?? "");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  if (!items.length) return null;

  const activeIndex = items.findIndex((item) => item.url === `#${activeId}`);
  const activeSection = items.findLastIndex(
    (item, index) => index <= activeIndex && item.depth === 2,
  );
  let section = -1;
  const visibleItems = items.filter((item, index) => {
    if (item.depth === 2) section = index;
    // Keep standalone subsections reachable even without a parent heading.
    return (
      variant === "mobile" ||
      item.depth === 2 ||
      section === -1 ||
      section === activeSection
    );
  });

  const links = (
    <nav id={navId} aria-label={label} className="space-y-1">
      {visibleItems.map((item) => (
        <a
          key={item.url}
          href={item.url}
          aria-current={activeId === item.url.slice(1) ? "location" : undefined}
          onClick={() => {
            // Keep native hash navigation and move keyboard focus to the section.
            document
              .getElementById(item.url.slice(1))
              ?.focus({ preventScroll: true });
            setIsExpanded(false);
          }}
          className={`block border-l-2 py-1.5 pr-2 text-sm lg:text-[13px] leading-5 transition-colors ${item.depth === 3 ? "pl-6" : "pl-3"} ${activeId === item.url.slice(1) ? "border-link text-foreground font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          {item.value}
        </a>
      ))}
    </nav>
  );

  if (variant === "mobile") {
    return (
      <div className="mb-2 sm:mb-4 lg:hidden">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={navId}
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-muted-foreground ${isExpanded ? "rotate-180" : ""}`}
          />
        </button>
        <div hidden={!isExpanded} className="max-h-72 overflow-y-auto pb-2">
          {links}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-2 pl-3.5 text-[13px] font-medium text-muted-foreground">
        {label}
      </p>
      {links}
    </div>
  );
}
