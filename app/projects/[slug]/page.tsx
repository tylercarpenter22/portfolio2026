import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/icons";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { default: Content } = await import(
    `@/content/projects/${slug}.mdx`
  );

  const statusColor =
    project.status === "In development"
      ? "border-accent text-accent"
      : project.status === "Live"
        ? "border-green-500 text-green-500"
        : "border-border text-muted-foreground";

  return (
    <Container className="py-24 md:py-32">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors mb-12"
      >
        <ArrowLeft className="w-3 h-3" />
        All projects
      </Link>

      {/* Header */}
      <div className="mb-10 max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="outline" className={statusColor}>
            {project.status}
          </Badge>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {project.tagline}
        </p>
      </div>

      {/* Metadata strip */}
      <div className="flex flex-wrap gap-x-8 gap-y-3 py-6 border-y border-border mb-10">
        <div>
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-0.5">
            Role
          </p>
          <p className="text-sm text-foreground">{project.role}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-0.5">
            Timeframe
          </p>
          <p className="text-sm text-foreground">{project.timeframe}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-0.5">
            Stack
          </p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Links */}
      {(project.links.demo || project.links.github) && (
        <div className="flex flex-wrap gap-3 mb-12">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <GithubIcon width={16} height={16} className="mr-2" />
              GitHub
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "sm" })}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Live Demo
            </a>
          )}
        </div>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="flex flex-col gap-4 max-w-2xl mb-12">
          {project.gallery.map((src, i) => (
            <div
              key={src}
              className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-border"
            >
              <Image
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      )}

      {/* MDX body */}
      <div className="max-w-2xl">
        <Content />
      </div>
    </Container>
  );
}
