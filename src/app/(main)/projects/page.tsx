import Hero from "@/components/hero";
import { ProjectEntry } from "@/components/project-entry";
import { getProjects } from "@/lib/projects";

export const metadata = {
  title: "Projects · Xuanqi Li",
  description: "Tools I’ve built to make everyday development a little easier.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  projects.sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <div className="blog-column blog-index">
      <Hero title="Projects" content={metadata.description} />
      <ul className="divide-y divide-border">
        {projects.map((project) => (
          <li key={project.id} className="py-8 first:pt-0">
            <ProjectEntry project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
