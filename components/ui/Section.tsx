import type { ReactNode } from "react";

type Props = { id?: string; title: string; children: ReactNode };

export function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="shell border-t border-line py-20 md:py-28">
      <h2 className="rise mb-12 max-w-3xl text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.025em] md:mb-16">
        {title}
      </h2>
      {children}
    </section>
  );
}
