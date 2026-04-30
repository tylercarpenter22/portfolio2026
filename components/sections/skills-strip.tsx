import {
  siPython,
  siJavascript,
  siC,
  siReact,
  siHtml5,
  siCss,
  siVite,
  siDjango,
  siSpring,
  siExpress,
  siMysql,
  siMongodb,
  siDocker,
  siLinux,
  siVmware,
  siGit,
  siJira,
  siKalilinux,
  siWireshark,
  siRedhat,
} from "simple-icons";
import { Fragment } from "react";
import { Container } from "@/components/layout/container";

interface SkillIcon {
  path: string;
  hex: string;
}

interface Skill {
  name: string;
  icon?: SkillIcon;       // simple-icons: fill SVG
  imgSrc?: string;        // external/multicolor SVG via <img>
  fallback?: string;      // text fallback when no icon exists
}

const SKILL_CATEGORIES: { label: string; skills: Skill[] }[] = [
  {
    label: "Languages",
    skills: [
      { name: "Python", icon: siPython },
      {
        name: "Java",
        imgSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      { name: "JavaScript", icon: siJavascript },
      { name: "C", icon: siC },
      { name: "PowerShell", fallback: "PS" },
    ],
  },
  {
    label: "Frontend",
    skills: [
      { name: "React", icon: siReact },
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "Vite", icon: siVite },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Django", icon: siDjango },
      { name: "Spring", icon: siSpring },
      { name: "Express", icon: siExpress },
      { name: "MySQL", icon: siMysql },
      { name: "MongoDB", icon: siMongodb },
      { name: "Docker", icon: siDocker },
    ],
  },
  {
    label: "Security",
    skills: [
      { name: "Kali Linux", icon: siKalilinux },
      { name: "Wireshark", icon: siWireshark },
      { name: "Red Hat", icon: siRedhat },
      { name: "Linux", icon: siLinux },
      { name: "SELinux", fallback: "SE" },
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      { name: "Git", icon: siGit },
      { name: "Jira", icon: siJira },
      { name: "VMware", icon: siVmware },
      { name: "Docker", icon: siDocker },
      { name: "AWS", fallback: "AWS" },
    ],
  },
];

function SkillChip({ name, icon, imgSrc, fallback }: Skill) {
  return (
    <span className="inline-flex items-center gap-2 bg-muted border border-border/60 rounded-md px-2.5 py-1.5">
      {imgSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgSrc}
          alt={name}
          width={16}
          height={16}
          className="w-4 h-4 flex-shrink-0"
        />
      ) : icon ? (
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 flex-shrink-0"
          style={{ fill: `#${icon.hex}` }}
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="font-mono text-[10px] font-semibold text-muted-foreground w-4 text-center flex-shrink-0">
          {fallback ?? name.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className="text-sm text-foreground/90">{name}</span>
    </span>
  );
}

export function SkillsStrip() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <Container>
        <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
          01 / Toolkit
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-12">
          Skills &amp; Technologies
        </h2>

        <div className="space-y-8">
          {SKILL_CATEGORIES.map(({ label, skills }) => (
            <div key={label}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-0.5 h-4 bg-primary rounded-full" />
                <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                  {label}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-0">
                {skills.map((skill, i) => (
                  <Fragment key={skill.name}>
                    <SkillChip {...skill} />
                    {i < skills.length - 1 && (
                      <span className="mx-2 text-muted-foreground/40 select-none text-sm">
                        ·
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
