import projects from "./projects.json";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  tools: string[];
};

export type GithubProject = Project & { url: string; artwork: string };

type ProjectCatalog = {
  featured: Project;
  repositories: GithubProject[];
};

export const projectCatalog: ProjectCatalog = projects;
