import type { ProjectFrontmatter } from "@/types/project";

export const PROJECTS: ProjectFrontmatter[] = [
  {
    title: "BloomBoard",
    slug: "bloomboard",
    tagline:
      "A thinking tool for self-directed investors to model, compare, and simulate portfolios with real-time market data.",
    summary:
      "Full-stack MERN-style app built with React, Vite, Express, and MongoDB. Pulls live stock data from the Finnhub API to power portfolio simulations.",
    role: "Backend Lead + Product Vision",
    timeframe: "Spring 2026",
    status: "Completed",
    featured: true,
    order: 1,
    tags: ["fullstack"],
    stack: ["React", "Vite", "Express", "MongoDB", "Finnhub API"],
    links: { demo: "", github: "" },
    cover: "/bloomboard-logo.png",
    gallery: ["/bloomboard-1.png", "/bloomboard-2.png"],
  },
  {
    title: "CRM System",
    slug: "crm-system",
    tagline:
      "Full-stack customer relationship management with secure authentication and role-based access control.",
    summary:
      "A Python Django web application backed by MySQL. Implements secure user authentication, role-based access control, and full CRUD operations for customer records and interaction history.",
    role: "Solo Developer",
    timeframe: "Dec. 2024 – Mar. 2025",
    status: "Completed",
    featured: true,
    order: 2,
    tags: ["fullstack"],
    stack: ["Python", "Django", "MySQL", "HTML/CSS", "Git"],
    links: { demo: "", github: "" },
    cover: "/goober_crm_logo.svg",
    gallery: ["/crm-1.png"],
  },
  {
    title: "D&D Character Sheet",
    slug: "dnd-character-sheet",
    tagline:
      "Desktop application for creating and managing D&D character sheets with persistent JSON storage.",
    summary:
      "A solo full-stack desktop application using a Java Swing GUI. Back-end attribute logic is built with OOP principles and JSON-based persistence via the Jackson library.",
    role: "Solo Developer",
    timeframe: "Nov. 2024 – Jan. 2025",
    status: "Completed",
    featured: true,
    order: 3,
    tags: ["other"],
    stack: ["Java", "JavaScript", "JSON", "Swing"],
    links: { demo: "", github: "" },
    cover: "/dnd-logo.png",
    gallery: ["/dnd-1.png", "/dnd-2.png"],
  },
];

export function getAllProjects(): ProjectFrontmatter[] {
  return [...PROJECTS].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectFrontmatter[] {
  return PROJECTS.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectFrontmatter | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
