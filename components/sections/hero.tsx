import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

export function Hero() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16">

          {/* Text content */}
          <div className="flex-1 min-w-0">
            <p className="font-mono text-xl text-primary tracking-widest uppercase mb-6">
              Cyber and Software Engineering
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-foreground mb-8 leading-none">
              Tyler
              <br />
              Carpenter
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Building secure systems and full-stack software.{" "}
              <span className="text-foreground font-medium">
                Active Secret Security Clearance.
              </span>
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/projects" className={buttonVariants({ size: "lg" })}>
                View Projects
              </Link>
              <Link
                href="/experience"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                My Experience
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Get in touch
              </Link>
              <a
                href={SITE_CONFIG.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                Resume ↗
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="w-56 h-64 md:w-64 md:h-72 lg:w-72 lg:h-80 flex-shrink-0 rounded-2xl overflow-hidden bg-muted border border-border">
            <Image
              src="/portrait.png"
              alt="Tyler Carpenter"
              width={288}
              height={320}
              className="w-full h-full object-cover object-top"
              priority
            />
          </div>

        </div>
      </Container>
    </section>
  );
}
