import { Container } from "@/components/layout/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="py-24 md:py-32">

      <div className="mb-16">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          Get in Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Contact
        </h1>
      </div>

      <div className="max-w-xl">
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          The best way to reach me is by email. I&apos;m always open to talking about
          new opportunities, interesting projects, or just connecting.
        </p>

        {/* Email */}
        <div className="mb-12">
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">
            Email
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-mono text-xl md:text-2xl text-foreground hover:text-accent transition-colors break-all"
          >
            {SITE_CONFIG.email}
          </a>
        </div>

        {/* Socials */}
        <div>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">
            Elsewhere
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <GithubIcon width={20} height={20} />
              <span className="font-mono text-sm group-hover:text-accent transition-colors">
                github.com/tylercarpenter22
              </span>
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <LinkedinIcon width={20} height={20} />
              <span className="font-mono text-sm group-hover:text-accent transition-colors">
                linkedin.com/in/tyler-carpenter22
              </span>
            </a>
          </div>
        </div>
      </div>

    </Container>
  );
}
