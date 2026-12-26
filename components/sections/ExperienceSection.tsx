import { roles } from "@/content/experience";
import { Section } from "@/components/ui/Section";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Where I've been building.">
      <ol>
        {roles.map((role) => (
          <li
            key={`${role.org}-${role.period}`}
            className="rise grid gap-x-12 gap-y-4 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <p className="font-semibold">{role.period}</p>
              <p className="mt-1 text-soft">{role.location}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl font-bold leading-tight tracking-[-0.02em]">
                {role.title}, {role.org}
              </h3>
              <p className="mt-3 max-w-[70ch] leading-relaxed">{role.summary}</p>
              <ul className="mt-4 max-w-[70ch] list-disc space-y-2 pl-5 text-soft marker:text-court">
                {role.highlights.slice(0, 4).map((h) => (
                  <li key={h} className="pl-1 leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
