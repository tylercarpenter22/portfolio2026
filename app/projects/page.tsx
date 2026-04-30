import { Container } from "@/components/layout/container";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { getAllProjects } from "@/lib/projects";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Container className="py-24 md:py-32">
      <div className="mb-12">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          All Work
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Projects
        </h1>
      </div>

      <ProjectsGrid projects={projects} />
    </Container>
  );
}
