import { Container } from "@/components/layout/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE_CONFIG } from "@/lib/constants";

export function CTA() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <Container>
        <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
          03 / Let&apos;s Talk
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
          Get in touch
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md leading-relaxed">
          Always happy to connect — whether it&apos;s about a project, an
          opportunity, or just to talk tech.
        </p>

        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="font-mono text-xl md:text-2xl text-foreground hover:text-accent transition-colors block mb-10"
        >
          {SITE_CONFIG.email}
        </a>

        <div className="flex items-center gap-5">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon width={18} height={18} />
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon width={18} height={18} />
            LinkedIn
          </a>
        </div>
      </Container>
    </section>
  );
}
