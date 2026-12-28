import fs from "node:fs/promises";
import path from "path";
import yaml from "js-yaml";

export type Project = {
  id: number;
  title: string;
  image?: string;
  description: string;
  useCase?: string;
  example?: string;
  docsUrl?: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  status: string;
  featured: boolean;
  year: string;
};

type ProjectsData = {
  projects: Project[];
};

export async function getProjects(): Promise<Project[]> {
  const projectsPath = path.join(process.cwd(), "content", "projects.yaml");
  const fileContents = await fs.readFile(projectsPath, "utf8");
  const data = yaml.load(fileContents) as ProjectsData;
  return data.projects;
}
