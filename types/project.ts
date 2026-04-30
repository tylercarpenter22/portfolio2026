export interface ProjectFrontmatter {
  title: string;
  slug: string;
  tagline: string;
  summary: string;
  role: string;
  timeframe: string;
  status: "Live" | "In development" | "Completed" | "Archived";
  featured: boolean;
  order: number;
  tags: string[];
  stack: string[];
  links: {
    demo?: string;
    github?: string;
  };
  cover?: string;
  gallery?: string[];
}

export interface Project extends ProjectFrontmatter {
  content: string;
}
