import { Hero } from "@/components/sections/hero";
import { SkillsStrip } from "@/components/sections/skills-strip";
import { FeaturedProjects } from "@/components/sections/featured-projects";

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsStrip />
      <FeaturedProjects />
    </>
  );
}
