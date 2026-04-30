"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";
import type { ProjectFrontmatter } from "@/types/project";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Full-stack", value: "fullstack" },
  { label: "Security", value: "security" },
  { label: "Other", value: "other" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

interface ProjectsGridProps {
  projects: ProjectFrontmatter[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [active, setActive] = useState<FilterValue>("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setActive(value)}
            className={cn(
              "font-mono text-xs px-3 py-1.5 rounded-full border transition-all duration-150",
              active === value
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.slug}
              index={String(i + 1).padStart(2, "0")}
              title={project.title}
              tagline={project.tagline}
              stack={project.stack}
              status={project.status}
              slug={project.slug}
              cover={project.cover}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-muted-foreground font-mono text-sm">
            No projects in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
