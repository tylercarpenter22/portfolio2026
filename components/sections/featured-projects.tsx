import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProjects } from "@/lib/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section className="py-24 md:py-32 border-t border-border">
      <Container>
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
              02 / Featured Work
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
              Selected Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            All projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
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
      </Container>
    </section>
  );
}
