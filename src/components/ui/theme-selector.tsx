"use client";

import * as React from "react";
import { LaptopMinimal, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const THEME_OPTIONS = [
  {
    label: "Light",
    value: "light",
    icon: Sun,
  },
  {
    label: "Dark",
    value: "dark",
    icon: Moon,
  },
  {
    label: "System",
    value: "system",
    icon: LaptopMinimal,
  },
] as const;

export function ThemeSelector() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? (theme ?? "system") : "system";
  const currentOption =
    THEME_OPTIONS.find((option) => option.value === currentTheme) ??
    THEME_OPTIONS[2];
  const CurrentIcon = currentOption.icon;

  const trigger = React.useRef<HTMLButtonElement>(null);
  const menuId = React.useId();

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  React.useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          closeMenu();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Button
        ref={trigger}
        variant="ghost"
        size="icon"
        onClick={() => setOpen((value) => !value)}
        aria-controls={menuId}
        aria-expanded={open}
        aria-label={`Theme selector. Current theme: ${currentOption.label}.`}
        title={`Theme: ${currentOption.label}`}
      >
        <CurrentIcon className="size-4" />
      </Button>
      <div
        hidden={!open}
        id={menuId}
        className="absolute right-0 top-full z-50 mt-2 min-w-32 rounded-lg border border-border bg-background p-1 shadow-md"
        role="group"
        aria-label="Theme options"
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-sm hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-accent aria-pressed:text-link"
            aria-pressed={value === currentTheme}
            onClick={() => {
              setTheme(value);
              closeMenu();
            }}
          >
            <Icon aria-hidden size={16} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
