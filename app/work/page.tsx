import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects & Case Studies — Full-Stack Developer Portfolio",
  description:
    "Full-stack projects by Dominic Lasap — React, Next.js, Node.js, and Supabase apps for CRM, real estate, fintech, and AI. The problem, the decisions, and the outcome for each.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="shell pb-24 pt-14 md:pb-32 md:pt-20">
      <h1 className="enter text-[length:var(--text-title)] font-extrabold leading-[1.05] tracking-[-0.03em]">
        Work
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
        Six shipped projects. Each case study covers the problem, the decisions that mattered, and
        how it turned out.
      </p>
      <div className="mt-14 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-y-20">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
