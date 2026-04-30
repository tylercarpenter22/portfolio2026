import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Container } from "@/components/layout/container";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-auto">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-mono">
            © {new Date().getFullYear()} Tyler Carpenter
          </p>

          <p className="text-xs text-muted-foreground">
            Built with Next.js · Hosted on GitHub Pages
          </p>

          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
            <Link
              href={SITE_CONFIG.resume}
              target="_blank"
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              Resume ↗
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
