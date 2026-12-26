import type { CSSProperties } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Arrow } from "@/components/ui/Arrow";
import { Button } from "@/components/ui/Button";
import { Screenshot } from "@/components/ui/Screenshot";

export function Hero() {
  const flagship = projects[0];

  return (
    <section className="shell pb-14 pt-12 md:pb-20 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h1 className="enter text-[length:var(--text-display)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            {profile.headline} {profile.headlineAccent}
          </h1>
          <p
            className="enter mt-6 max-w-xl text-lg leading-relaxed text-soft md:text-xl md:leading-relaxed"
            style={{ "--enter-delay": "80ms" } as CSSProperties}
          >
            {profile.subhead}
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={{ "--enter-delay": "160ms" } as CSSProperties}>
            <Button href="#work">See my work</Button>
            <Button href={profile.resumePath} download variant="outline">
              Download résumé
            </Button>
          </div>
          <p className="enter mt-7 flex items-center gap-2.5 text-soft" style={{ "--enter-delay": "240ms" } as CSSProperties}>
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-court" />
            <span>
              <span className="font-semibold text-ink">{profile.availability}</span>, based in{" "}
              {profile.location}
            </span>
          </p>
        </div>

        <Link href={`/work/${flagship.slug}`} className="group block rounded-xl lg:col-span-6">
          <div className="uncover">
            <Screenshot
              shot={flagship.screenshots[0]}
              sizes="(min-width: 1024px) 580px, 100vw"
              priority
            />
          </div>
          <span className="mt-4 inline-flex items-center gap-2 font-semibold group-hover:text-court">
            {flagship.title}: read the case study <Arrow />
          </span>
        </Link>
      </div>

      <dl className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 md:mt-20">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-row-reverse items-baseline gap-2">
            <dt className="text-soft">{stat.label}</dt>
            <dd className="font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
