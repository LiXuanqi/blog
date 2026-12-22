"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ScrollHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    let previous = window.scrollY;
    const onScroll = () => {
      // Ignore overscroll bounce and small direction changes on touchscreens.
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, bottom));
      if (y <= element.offsetHeight) {
        setHidden(false);
      } else if (Math.abs(y - previous) >= 8) {
        setHidden(y > previous);
      } else {
        return;
      }
      previous = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={header}
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-22 border-b border-border bg-background sm:h-16",
        "motion-safe:transition-transform motion-safe:duration-200 focus-within:translate-y-0 focus-within:transition-none",
        hidden && "-translate-y-full",
      )}
    >
      {children}
    </header>
  );
}
