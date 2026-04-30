import { Container } from "@/components/layout/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = { title: "About" };

const INTERESTS = [
  "Cybersecurity & Offensive Security",
  "Systems Programming",
  "Full-Stack Web Development",
  "CTF Competitions",
  "Financial Markets",
  "Dungeons & Dragons",
];

const INVOLVEMENT = [
  {
    org: "Hack@UCF",
    role: "Member",
    description: "UCF's competitive cybersecurity club. Participates in CTF competitions and security research.",
  },
  {
    org: "INIT",
    role: "Member",
    description: "UCF's software development organization. Collaborates on software projects and technical development.",
  },
];

export default function AboutPage() {
  return (
    <Container className="py-24 md:py-32">

      {/* Header */}
      <div className="mb-16">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          About
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          About Me
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16">

        {/* Left: Bio + Involvement */}
        <div>

          {/* Bio */}
          <div className="space-y-5 text-muted-foreground leading-relaxed mb-16">
            <p>
              I&apos;m Tyler — a Cyber and Software Engineer finishing my Bachelor&apos;s in
              Information Technology at the University of Central Florida, with a minor in
              Secure Computing &amp; Networks. I graduate in May 2026 and start full-time
              as a Software Engineer at Northrop Grumman that June.
            </p>
            <p>
              I care about building things that are both useful and secure. Most of my work
              sits at the intersection of those two ideas — whether that&apos;s hardening
              infrastructure, building full-stack applications with security-first design, or
              digging into low-level systems to understand how they actually work. I hold an
              Active Secret Security Clearance, which reflects the kind of environments
              I&apos;ve been trusted to work in.
            </p>
            <p>
              Outside of work and school, I compete in CTF competitions, contribute to
              software projects through campus organizations, and spend too much time thinking
              about portfolio optimization and D&amp;D character builds — sometimes at the
              same time.
            </p>
          </div>

          {/* Involvement */}
          <div className="border-t border-border pt-12">
            <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
              01 / Involvement
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">
              Campus &amp; Community
            </h2>

            <div className="space-y-6">
              {INVOLVEMENT.map((item) => (
                <div
                  key={item.org}
                  className="flex gap-5 p-5 rounded-lg border border-border bg-muted"
                >
                  <div className="w-0.5 flex-shrink-0 bg-primary rounded-full" />
                  <div>
                    <div className="flex items-baseline gap-3 mb-1">
                      <h3 className="font-semibold text-foreground">{item.org}</h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {item.role}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Interests + Links */}
        <div className="space-y-10">

          {/* Interests */}
          <div>
            <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">
              Interests
            </p>
            <ul className="space-y-2.5">
              {INTERESTS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-4">
              Find me
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <GithubIcon width={16} height={16} />
                <span className="text-sm font-mono group-hover:text-primary transition-colors">
                  github.com/tylercarpenter22
                </span>
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <LinkedinIcon width={16} height={16} />
                <span className="text-sm font-mono group-hover:text-primary transition-colors">
                  linkedin.com/in/tyler-carpenter22
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>

    </Container>
  );
}
