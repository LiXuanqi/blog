import { Box, Terminal } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectEntry({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const Icon = project.technologies.includes("CLI") ? Terminal : Box;
  const Heading = compact ? "h3" : "h2";
  return (
    <article>
      <Heading
        className={cn(
          "font-serif leading-tight",
          compact
            ? "text-xl font-semibold"
            : "text-2xl font-medium sm:text-3xl",
        )}
      >
        <Icon
          aria-hidden
          size={19}
          className="mr-2 inline-block align-baseline text-link"
        />
        {compact ? (
          <a className="hover:text-link" href={project.githubUrl}>
            {project.title}
            <span className="whitespace-nowrap text-sm font-normal text-link">
              &nbsp;↗
            </span>
            <span className="sr-only"> on GitHub</span>
          </a>
        ) : (
          project.title
        )}
      </Heading>
      <p
        className={cn(
          "mt-2 leading-relaxed",
          compact ? "text-sm text-muted-foreground" : "text-foreground/85",
        )}
      >
        {project.description}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-4 font-mono text-xs leading-5 text-muted-foreground">
        {!compact && (
          <span>
            {project.year} · {project.status}
          </span>
        )}
        <span>
          {project.technologies
            .map((tech) => tech.replaceAll(" ", "\u00a0"))
            .join(" · ")}
        </span>
      </div>
      {!compact && (
        <div className="mt-5 space-y-4">
          {project.useCase && (
            <p className="leading-7 text-foreground/85">{project.useCase}</p>
          )}
          {project.example && (
            <pre className="overflow-x-auto rounded-lg border border-border px-3 py-4 font-mono text-xs leading-6 sm:text-sm">
              <code>{project.example}</code>
            </pre>
          )}
          <div className="flex flex-wrap gap-5 text-sm font-medium text-link underline-offset-4 [&_a:hover]:underline">
            <a
              href={project.githubUrl}
              aria-label={`GitHub for ${project.title}`}
            >
              GitHub ↗
            </a>
            {project.docsUrl && <a href={project.docsUrl}>Documentation ↗</a>}
            {project.liveUrl && <a href={project.liveUrl}>Live demo ↗</a>}
          </div>
        </div>
      )}
    </article>
  );
}
