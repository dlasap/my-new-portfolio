import Link from "next/link";
import type { Project } from "@/content/types";
import { Screenshot } from "@/components/ui/Screenshot";

/** Cover on top, text below. The title link stretches over the whole card. */
export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const cover = project.screenshots[0];

  return (
    <article className="rise group relative">
      {cover && (
        <Screenshot
          shot={cover}
          crop={!wide}
          sizes={wide ? "(min-width: 1216px) 1152px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="transition-colors duration-150 group-hover:border-court"
        />
      )}
      <div className={wide ? "mt-6 grid gap-x-12 gap-y-3 md:grid-cols-2" : "mt-5"}>
        <div>
          <h3
            className={`font-bold leading-tight tracking-[-0.02em] ${wide ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}
          >
            <Link
              href={`/work/${project.slug}`}
              className="decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:text-court group-hover:underline"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-soft">
            {project.org}, {project.period}
          </p>
        </div>
        <div className={wide ? "" : "mt-3"}>
          <p className="max-w-prose leading-relaxed">{project.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-soft">{project.stack.join(", ")}</p>
        </div>
      </div>
    </article>
  );
}
