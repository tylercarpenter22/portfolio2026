import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ShieldCheck, MapPin, Calendar, Award, GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = { title: "Experience" };

const WORK_EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Northrop Grumman",
    location: "Orlando, FL",
    period: "June 2026 – Present",
    current: true,
    bullets: [],
  },
  {
    role: "Technical Intern",
    company: "Northrop Grumman",
    location: "Orlando, FL",
    period: "June 2025 – May 2026",
    current: false,
    bullets: [
      "Supported infrastructure, software, and cybersecurity teams for the Cross-Domain Handling of Releasable Data (CHORD) program, a classified Cross Domain Solution (CDS).",
      "Hardened RHEL systems using SELinux policy configuration and enforced security baselines across classified network infrastructure, reducing attack surface in compliance with program security requirements.",
      "Conducted unit testing (JUnit) and regression testing on key functionalities, such as data schema configurations. Managed build versions, testing both locked and unlocked states.",
      "Produced technical documentation following program and vendor best practices. Authored the Data Owners Guide (DOG) and contributed to Vendor Self Assessments (VSAs).",
      "Administered access controls and implemented security measures for classified environments; performed Tier 1 troubleshooting and hardware/software installation; managed virtual machines using VMware.",
      "Performed unit testing and cross-functional support in an Agile environment using the Atlassian suite (Jira, Confluence). Served as temporary SCRUM master.",
    ],
  },
  {
    role: "Undergraduate Teaching Assistant — Computer Architecture",
    company: "University of Central Florida",
    department: "College of Engineering & Computer Science",
    location: "Orlando, FL",
    period: "Jan. 2025 – May 2025",
    current: false,
    bullets: [
      "Supported approximately 150 students through weekly office hours, providing targeted tutoring in assembly language, CPU pipelining, cache memory, and memory hierarchy.",
      "Graded assignments with detailed written feedback to reinforce understanding of low-level programming concepts including instruction set architecture and hardware simulation.",
      "Assisted students in debugging and optimizing projects involving low-level programming and hardware simulation tools, applying systematic problem-solving approaches.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    period: "2025–2028",
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    name: "Cyber Defense Pro",
    issuer: "TestOut",
    period: "2025",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    name: "IT Fundamentals Pro",
    issuer: "TestOut",
    period: "2023",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    name: "AWS Cloud Security Foundations",
    issuer: "Amazon Web Services",
    period: "2025",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

export default function ExperiencePage() {
  return (
    <Container className="py-24 md:py-32">

      {/* Page header */}
      <div className="mb-16">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          Work &amp; Education
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Experience
        </h1>
      </div>

      {/* Clearance banner */}
      <div className="mb-20 rounded-xl border border-primary/40 bg-primary/5 p-6 flex items-center gap-5">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-primary" />
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-primary mb-1">
            Security Clearance
          </p>
          <p className="text-lg font-semibold text-foreground">
            Active Secret Security Clearance
          </p>
        </div>
      </div>

      {/* ── Work Experience ── */}
      <section className="mb-20">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          01 / Experience
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-12">
          Work History
        </h2>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />

          <div className="space-y-14">
            {WORK_EXPERIENCE.map((job) => (
              <div key={job.role} className="relative pl-10">
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-primary bg-background" />

                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground leading-snug">
                      {job.role}
                    </h3>
                    <p className="text-primary font-medium mt-0.5">
                      {job.company}
                      {"department" in job && job.department ? (
                        <span className="text-muted-foreground font-normal">
                          {" "}· {job.department}
                        </span>
                      ) : null}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {job.period}
                      {job.current && (
                        <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-semibold uppercase tracking-wider">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {job.location}
                    </div>
                  </div>
                </div>

                {/* Bullet points */}
                {job.bullets.length > 0 && (
                  <ul className="space-y-2.5 mt-4">
                    {job.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-border" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education ── */}
      <section className="mb-20 border-t border-border pt-16">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          02 / Education
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-10">
          Academic Background
        </h2>

        <div className="rounded-xl border border-border bg-muted p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex gap-5 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground leading-snug">
                Bachelor of Science, Information Technology
              </h3>
              <p className="text-primary font-medium mt-1">
                University of Central Florida
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Secure Computing &amp; Networks Minor · Orlando, FL
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1 flex-shrink-0">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              May 2026
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              Orlando, FL
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="mb-20 border-t border-border pt-16">
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          03 / Certifications
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-10">
          Credentials
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="rounded-lg border border-border bg-muted p-5 flex items-start gap-4"
            >
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-lg ${cert.bg} flex items-center justify-center`}
              >
                <Award className={`w-5 h-5 ${cert.color}`} />
              </div>
              <div>
                <p className="font-medium text-foreground leading-snug">{cert.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {cert.issuer} · {cert.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Resume CTA ── */}
      <div className="border-t border-border pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-semibold text-foreground mb-1">Want the full picture?</p>
          <p className="text-sm text-muted-foreground">Download my resume for the complete summary.</p>
        </div>
        <a
          href={SITE_CONFIG.resume}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: "lg" })}
        >
          Download Resume ↗
        </a>
      </div>

    </Container>
  );
}
