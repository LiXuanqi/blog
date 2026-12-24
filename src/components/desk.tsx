import Link from "next/link";
import { DeskDog } from "./mascot";

// Separate hit targets keep the illustrated shortcuts usable without a mouse.
export function Desk() {
  return (
    <nav
      id="desk"
      aria-label="Explore the desk"
      className="mx-auto flex w-fit max-w-full items-end justify-center gap-1 border-b border-foreground/30 px-1 text-foreground/75 [&_a]:rounded-sm [&_a]:outline-ring motion-safe:[&_a]:transition-transform motion-safe:[&_a:hover]:-translate-y-1 [&_a:hover]:text-link"
    >
      <Link
        href="/uses"
        aria-label="Tools I use"
        title="Tools I use"
        className="w-14"
      >
        <svg
          aria-hidden
          viewBox="0 0 56 88"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        >
          <path
            d="M31 43 14 81h52L51 39"
            fill="var(--highlight)"
            className="opacity-0 dark:opacity-10"
            stroke="none"
          />
          <path d="M18 82 5 44 31 14l9 10M22 82 9 44 33 17" />
          <circle cx="7" cy="44" r="4" fill="var(--background)" />
          <circle cx="32" cy="15" r="3" fill="var(--background)" />
          <path d="M3 87q1-7 17-6 13 0 15 6Z" fill="var(--muted-foreground)" />
          <g transform="rotate(-24 40 33)">
            <circle
              cx="40"
              cy="39"
              r="6"
              fill="var(--background)"
              className="dark:fill-highlight"
            />
            <path d="M26 38q0-16 14-16t14 16Z" fill="var(--link)" />
          </g>
        </svg>
      </Link>
      <Link
        href="/en/posts"
        aria-label="Browse writing"
        title="Browse writing"
        className="w-14"
      >
        <svg
          aria-hidden
          viewBox="0 0 56 48"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="var(--background)"
        >
          <path d="M6 37h46q-3 5 0 10H6Q0 42 6 37Z" />
          <path
            d="M52 37H6q-6 5 0 10h46M11 32H47"
            fill="none"
            stroke="var(--link)"
            strokeWidth="3"
          />
          <rect
            x="8"
            y="26"
            width="46"
            height="10"
            rx="2"
            fill="var(--muted-foreground)"
          />
          <path d="M15 26v10m3-10v10m29-10v10" stroke="var(--background)" />
          <g transform="rotate(-8 28 20)">
            <path d="M4 13h40q6 6 0 10H4q3-5 0-10Z" />
            <path d="M9 18h27M19 18v9l3-3 3 3v-9" fill="var(--link)" />
          </g>
        </svg>
      </Link>
      <DeskDog />
      <Link
        href="/projects"
        aria-label="Explore projects"
        title="Explore projects"
        className="w-20"
      >
        <svg
          aria-hidden
          viewBox="0 0 80 58"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <rect x="7" y="6" width="66" height="47" rx="4" fill="var(--muted)" />
          <rect
            x="11"
            y="10"
            width="58"
            height="39"
            rx="1"
            fill="var(--background)"
          />
          <path
            d="m20 21 6 6-6 6m11 0h8"
            strokeWidth="2.5"
            stroke="var(--link)"
          />
          <path d="M1 52h78l-5 5H6Z" fill="var(--muted-foreground)" />
        </svg>
      </Link>
      <Link
        href="/coffee"
        aria-label="Take a coffee break"
        title="Coffee break"
        className="w-11"
      >
        <svg
          aria-hidden
          viewBox="0 0 44 56"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M14 20c6-7-7-8 1-15M23 21c6-5-5-7 1-12" opacity=".55" />
          <path d="M31 32q18-3 7 10l-8 2" strokeWidth="3" />
          <path d="M4 27h28q1 29-9 28H13Q3 55 4 27Z" fill="var(--link)" />
          <ellipse
            cx="18"
            cy="27"
            rx="14"
            ry="3"
            fill="var(--foreground)"
            stroke="var(--background)"
          />
          <path d="M10 35q0 11 3 13" stroke="var(--background)" opacity=".7" />
        </svg>
      </Link>
    </nav>
  );
}
