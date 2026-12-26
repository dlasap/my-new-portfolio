import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { Arrow } from "@/components/ui/Arrow";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

export function WorkSection() {
  /* The flagship's screenshot already fills the hero, so here it leads with its decisions. */
  const [flagship, second, ...rest] = featuredProjects;

  return (
    <Section id="work" title="Projects that shipped, and what I decided building them.">
      <article className="rise grid gap-10 rounded-xl bg-tint p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div className="lg:col-span-5">
          <h3 className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{flagship.title}</h3>
          <p className="mt-2 text-soft">
            {flagship.org}, {flagship.period}
          </p>
          <p className="mt-5 max-w-prose leading-relaxed">{flagship.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={`/work/${flagship.slug}`}>Read the case study</Button>
            {flagship.liveUrl && (
              <Button href={flagship.liveUrl} variant="outline">
                {flagship.liveLabel ?? "View live"} <Arrow out />
              </Button>
            )}
          </div>
        </div>
        <ul className="self-center lg:col-span-7">
          {flagship.decisions.map((d) => (
            <li
              key={d.title}
              className="border-t border-control/40 py-5 text-lg font-semibold leading-snug first:border-t-0 first:pt-0 last:pb-0 md:text-xl md:leading-snug"
            >
              {d.title}
            </li>
          ))}
        </ul>
      </article>

      <div className="mt-20 md:mt-28">
        <ProjectCard project={second} wide />
      </div>

      <div className="mt-20 grid gap-x-10 gap-y-16 md:mt-28 md:grid-cols-2 md:gap-y-20">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <p className="mt-16">
        <Link href="/work" className="text-link inline-flex items-center gap-2">
          View all projects <Arrow />
        </Link>
      </p>
    </Section>
  );
}
