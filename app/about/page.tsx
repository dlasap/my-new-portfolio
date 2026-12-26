import type { Metadata } from "next";
import Image from "next/image";
import { education, roles } from "@/content/experience";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { buildMetadata, jsonLd, profilePageSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `About ${profile.shortName} — Full-Stack Developer in Cebu, Philippines`,
  description: `${profile.name} is a full-stack software engineer (React, Next.js, Node.js, TypeScript, Supabase) from Cebu City, Philippines. Career history, education, and résumé.`,
  path: "/about",
  absoluteTitle: true,
});

export default function AboutPage() {
  return (
    <div className="shell pb-24 pt-14 md:pb-32 md:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profilePageSchema())} />
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <Image
          src={profile.photoPath}
          alt={`Portrait of ${profile.name}`}
          width={2176}
          height={3207}
          sizes="(min-width: 768px) 33vw, 224px"
          className="aspect-[4/5] w-56 rounded-xl object-cover object-[50%_12%] md:col-span-4 md:w-full"
          priority
        />
        <div className="self-center md:col-span-8">
          <h1 className="enter text-[length:var(--text-title)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            About {profile.shortName}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft md:text-xl md:leading-relaxed">
            I&apos;m a full-stack software engineer from {profile.location}, currently building a
            pickleball community platform as a solo founder while engineering client platforms for
            teams in the UK and US. My bias is toward shipping whole products — schema, API,
            frontend, and the growth loop around them.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={`mailto:${profile.email}`}>Get in touch</Button>
            <Button href={profile.resumePath} download variant="outline">
              Download résumé (PDF)
            </Button>
            <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="text-link">
              View résumé
            </a>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-line pt-12 md:mt-28 md:pt-16">
        <h2 className="text-[length:var(--text-h2)] font-bold tracking-[-0.025em]">Career</h2>
        <ol className="mt-10">
          {roles.map((role) => (
            <li
              key={`${role.org}-${role.period}`}
              className="rise grid gap-x-12 gap-y-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <p className="font-semibold">{role.period}</p>
                <p className="mt-1 text-soft">{role.location}</p>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-bold leading-tight tracking-[-0.02em]">
                  {role.title}, {role.org}
                </h3>
                <p className="mt-2 max-w-[70ch] leading-relaxed text-soft">{role.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 border-t border-line pt-12 md:pt-16">
        <h2 className="text-[length:var(--text-h2)] font-bold tracking-[-0.025em]">Education</h2>
        <div className="mt-10 grid gap-x-12 gap-y-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-semibold">{education.period}</p>
            <p className="mt-1 text-soft">{education.location}</p>
          </div>
          <div className="md:col-span-8">
            <h3 className="text-xl font-bold leading-tight tracking-[-0.02em]">
              {education.degree}, {education.school}
            </h3>
            <p className="mt-2 max-w-[70ch] leading-relaxed text-soft">{education.note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
