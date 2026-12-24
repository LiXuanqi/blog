import { DogButton } from "./mascot";
import { Avatar } from "./avatar";
import { ArrowUpRight, Rss, PawPrint } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function HomeHero() {
  return (
    <header className="space-y-6">
      <div className="flex items-center gap-4 sm:gap-6">
        <Avatar />
        <h1 className="font-serif text-[clamp(1.65rem,7.7vw,3rem)] leading-tight font-medium tracking-tight">
          Hi, I’m{" "}
          <span className="relative whitespace-nowrap">
            {SITE_CONFIG.copyrightName}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              className="absolute inset-x-0 -bottom-1 h-2 w-full fill-link"
            >
              <path d="M1 8 Q72 -3 185 4 Q201 5 199 8 Q89 3 6 10Z" />
            </svg>
          </span>
          .
        </h1>
      </div>
      <div className="space-y-3 text-base leading-relaxed text-foreground/80 sm:text-lg">
        <p>
          I’m a{" "}
          <strong className="font-medium text-foreground">
            software engineer on the API team at OpenAI
          </strong>
          . At Airtable, I helped build a relational database from scratch.
          Before that, I built tools for millions of businesses at LinkedIn.
        </p>
        <p>
          I like figuring out what happens behind a simple API call, usually
          several layers deeper than necessary. I write about what I find along
          the way.
        </p>
      </div>
      <nav
        aria-label="Profile and feed"
        className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-link [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1 [&_a]:underline-offset-4 [&_a:hover]:underline"
      >
        <a href={SITE_CONFIG.contact.social.github}>
          GitHub <ArrowUpRight size={15} aria-hidden />
        </a>
        <a href={SITE_CONFIG.contact.social.linkedin}>
          LinkedIn <ArrowUpRight size={15} aria-hidden />
        </a>
        <a href="/rss.xml">
          RSS <Rss size={13} aria-hidden />
        </a>
        <DogButton className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
          <PawPrint size={15} aria-hidden />
          Meet my reviewer
        </DogButton>
      </nav>
    </header>
  );
}
