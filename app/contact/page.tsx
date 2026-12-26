import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { profile } from "@/content/profile";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Hire a Full-Stack Developer",
  description: `Hire ${profile.shortName}, a remote full-stack developer (React, Next.js, Node.js). Email directly or send a message — replies within a day or two.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="shell grid gap-x-16 gap-y-12 pb-24 pt-14 md:pb-32 md:pt-20 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h1 className="enter text-[length:var(--text-title)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          Let&apos;s talk
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
          Hiring, contracting, or just want to compare notes on building in public? The form lands
          straight in my inbox, or email{" "}
          <a href={`mailto:${profile.email}`} className="text-link">
            {profile.email}
          </a>
          .
        </p>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  );
}
