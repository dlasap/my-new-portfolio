import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getProject, projects } from "@/content/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Arrow } from "@/components/ui/Arrow";
import { Button } from "@/components/ui/Button";
import { Screenshot } from "@/components/ui/Screenshot";
import { breadcrumbSchema, buildMetadata, jsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const others = [1, 2].map((step) => projects[(index + step) % projects.length]);
  const [cover, ...screens] = project.screenshots;

  return (
    <article className="shell pb-24 pt-14 md:pb-32 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        )}
      />
      <h1 className="enter max-w-4xl text-[length:var(--text-title)] font-extrabold leading-[1.05] tracking-[-0.03em]">
        {project.title}
      </h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-soft md:text-xl md:leading-relaxed">
        {project.summary}
      </p>

      <div className="mt-9 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <dl className="flex flex-wrap gap-x-12 gap-y-5">
          {[
            ["Organization", project.org],
            ["Role", project.role],
            ["When", project.period],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-soft">{label}</dt>
              <dd className="mt-0.5 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        {project.liveUrl && (
          <div className="shrink-0">
            <Button href={project.liveUrl}>
              {project.liveLabel ?? "View live"} <Arrow out />
            </Button>
          </div>
        )}
      </div>

      {cover && (
        <Screenshot
          shot={cover}
          sizes="(min-width: 1216px) 1152px, 100vw"
          priority
          className="mt-12 md:mt-16"
        />
      )}

      <div className="mt-6 md:mt-10">
        <Row title="The problem">
          <p className="text-lg leading-relaxed">{project.problem}</p>
        </Row>

        <Row title="Key decisions">
          <ul className="space-y-9">
            {project.decisions.map((d) => (
              <li key={d.title}>
                <h3 className="text-xl font-bold leading-snug tracking-[-0.015em]">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{d.body}</p>
              </li>
            ))}
          </ul>
        </Row>

        <Row title="Outcome">
          <p className="text-lg leading-relaxed">{project.outcome}</p>
        </Row>

        <Row title="Stack">
          <p className="leading-relaxed text-soft">{project.stack.join(", ")}</p>
        </Row>
      </div>

      {screens.length > 0 && (
        <section className="border-t border-line pt-12 md:pt-16">
          <h2 className="text-2xl font-bold tracking-[-0.02em]">More screens</h2>
          <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
            {screens.map((shot) => (
              <figure key={shot.src} className="rise">
                <Screenshot shot={shot} sizes="(min-width: 768px) 50vw, 100vw" />
                {shot.caption && <figcaption className="mt-3 text-soft">{shot.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="More projects" className="mt-20 border-t border-line pt-12 md:mt-28 md:pt-16">
        <h2 className="text-2xl font-bold tracking-[-0.02em]">More work</h2>
        <div className="mt-8 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </nav>
    </article>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rise grid gap-x-12 gap-y-5 border-t border-line py-12 first:border-t-0 md:grid-cols-12 md:py-16">
      <h2 className="text-2xl font-bold tracking-[-0.02em] md:col-span-4">{title}</h2>
      <div className="max-w-[70ch] md:col-span-8">{children}</div>
    </section>
  );
}
