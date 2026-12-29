import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ExperienceLink } from "./experience-link";
import { Avatar } from "@/components/avatar";
import { resume } from "@/generated/resume/resume";
import { getPublishedPosts } from "@/lib/generated-content";
import { getProjects } from "@/lib/projects";
import roles from "../../../../content/resume-web.json";
import { ResumeFrame } from "./resume-frame";

export const metadata = { title: "Resume · Xuanqi Li" };

function month(value: string) {
  return new Date(value + "-01").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function ResumePage() {
  const { basics, work, education } = resume;
  const [projects, posts] = await Promise.all([
    getProjects(),
    getPublishedPosts(),
  ]);
  const current = work.find((job) => job.current);
  return (
    <ResumeFrame>
      <header className="flex items-center gap-5 py-10 sm:gap-7 sm:py-14">
        <Avatar />
        <div>
          <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
            {basics.name}
          </h1>
          <p className="mt-2 text-base sm:text-lg">
            {current
              ? `${current.position === "Member of Technical Staff" ? "MTS" : current.position} at ${current.name}`
              : "Software engineer"}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-link [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1 [&_a:hover]:underline">
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MapPin size={14} aria-hidden />
              {basics.location
                .split(", ")
                .at(-1)
                ?.replace(/ \d{5}$/, "")}
            </span>
            <a href={`mailto:${basics.email}`}>
              <Mail size={14} aria-hidden />
              Email
            </a>
            {basics.profiles.map(({ network, url }) => (
              <a key={url} href={url}>
                {network}
                <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </header>
      <section>
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">
          Selected work
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <article key={project.id}>
                <a
                  href={project.githubUrl}
                  className="group block hover:text-link"
                >
                  {project.image && (
                    <Image
                      src={project.image}
                      alt=""
                      width={400}
                      height={154}
                      className="mb-4 w-full rounded-xl border transition-shadow group-hover:shadow-md"
                    />
                  )}
                  <h3 className="flex items-center gap-1 font-semibold">
                    {project.title}
                    <ArrowUpRight size={16} className="text-link" aria-hidden />
                  </h3>
                </a>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                {project.example && (
                  <details className="mt-2 text-sm">
                    <summary className="cursor-pointer text-link hover:underline">
                      Code example
                    </summary>
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-muted p-3 text-xs">
                      <code>{project.example}</code>
                    </pre>
                    {project.docsUrl && (
                      <a
                        className="mt-2 inline-block text-link hover:underline"
                        href={project.docsUrl}
                      >
                        Documentation ↗
                      </a>
                    )}
                  </details>
                )}
              </article>
            ))}
        </div>
      </section>
      <section className="mt-10 border-t pt-7">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          Experience
        </h2>
        {work.map((job) => {
          const role = roles.find(
            (entry) =>
              entry.company === job.name && entry.startDate === job.startDate,
          );
          const story =
            role?.post && posts.find((post) => post.slug === role.post);
          return (
            <article
              key={job.startDate}
              className="relative ml-1 border-l pb-8 pl-6 last:border-transparent last:pb-0"
            >
              <span
                className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-border ring-4 ring-background data-[current=true]:bg-link"
                data-current={job.current}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">{job.name}</h3>
                <span className="text-sm tabular-nums text-muted-foreground">
                  {month(job.startDate)} –{" "}
                  {job.endDate ? month(job.endDate) : "Present"}
                </span>
              </div>
              <p className="text-sm font-medium text-link">{job.position}</p>
              {role?.highlights ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-foreground/85 marker:text-muted-foreground">
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : role?.summary ? (
                <p className="mt-2 leading-relaxed text-foreground/85">
                  {role.summary}
                </p>
              ) : null}
              {role?.links && (
                <ul
                  aria-label={`Related links for ${job.name}`}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {role.links.map((link) => (
                    <li
                      key={link.url}
                      className={
                        role.links.length % 2 === 1 &&
                        link === role.links.at(-1)
                          ? "sm:col-span-2"
                          : undefined
                      }
                    >
                      <ExperienceLink {...link} />
                    </li>
                  ))}
                </ul>
              )}
              {story && (
                <Link
                  href={`/en/posts/${story.slug}`}
                  className="mt-4 flex items-center gap-4 text-sm font-medium hover:text-link"
                >
                  {story.image && (
                    <Image
                      src={story.image}
                      width={104}
                      height={64}
                      alt=""
                      className="rounded-lg"
                    />
                  )}
                  {story.title} →
                </Link>
              )}
            </article>
          );
        })}
      </section>
      <section className="mt-10 border-t pt-7">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">
          Education
        </h2>
        {education.map((school) => (
          <article key={school.institution}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold">{school.institution}</h3>
              <span className="text-sm text-muted-foreground">
                {month(school.startDate)} – {month(school.endDate)}
              </span>
            </div>
            {school.highlights.map((line) => (
              <p key={line} className="mt-1 text-foreground/85">
                {line}
              </p>
            ))}
          </article>
        ))}
      </section>
    </ResumeFrame>
  );
}
