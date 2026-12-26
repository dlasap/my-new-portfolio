import { stackGroups } from "@/content/stack";
import { Section } from "@/components/ui/Section";

export function StackSection() {
  return (
    <Section title="The stack behind the work.">
      <dl>
        {stackGroups.map((group) => (
          <div
            key={group.label}
            className="rise grid gap-x-12 gap-y-2 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-12"
          >
            <dt className="font-bold md:col-span-4">{group.label}</dt>
            <dd className="leading-relaxed text-soft md:col-span-8">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
