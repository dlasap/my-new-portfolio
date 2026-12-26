import { profile } from "@/content/profile";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline md:min-h-0";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-10 text-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-bold text-ink">{profile.name}</p>
          <p>{profile.role}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href={`mailto:${profile.email}`} className={link}>
            {profile.email}
          </a>
          <a href={profile.resumePath} download className={link}>
            Résumé (PDF)
          </a>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} {profile.shortName}
        </p>
      </div>
    </footer>
  );
}
