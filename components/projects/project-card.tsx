import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  index: string;
  title: string;
  tagline: string;
  stack: string[];
  status: string;
  slug: string;
  cover?: string;
  className?: string;
}

export function ProjectCard({
  index,
  title,
  tagline,
  stack,
  status,
  slug,
  cover,
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className={cn(
        "group block rounded-lg border border-border bg-muted overflow-hidden transition-all duration-200 hover:border-primary",
        className,
      )}
    >
      {/* Cover image */}
      {cover ? (
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-border">
          <Image
            src={cover}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div className="w-full aspect-[16/9] bg-muted border-b border-border flex items-center justify-center">
          <span className="font-mono text-4xl font-bold text-border select-none">
            {index}
          </span>
        </div>
      )}

      {/* Card body */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <span className="font-mono text-xs text-muted-foreground">{index}</span>
          <Badge
            variant="outline"
            className={cn(
              "text-xs",
              status === "In development" && "border-accent text-accent",
            )}
          >
            {status}
          </Badge>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          {tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">
          View project →
        </span>
      </div>
    </Link>
  );
}
