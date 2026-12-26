import { Button } from "@/components/ui/Button";
import { profile } from "@/content/profile";

export function CTASection() {
  return (
    <section id="contact" className="bg-court text-white selection:bg-white selection:text-court-deep">
      <div className="shell py-20 md:py-28">
        <h2 className="rise max-w-4xl text-[length:var(--text-display)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          Need someone who ships? Let&apos;s talk.
        </h2>
        <div className="rise mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <Button href={`mailto:${profile.email}`} variant="inverse">
            Email me directly
          </Button>
          <p className="text-court-pale">
            {profile.email}
            <br />
            Replies within a day or two from {profile.location}
          </p>
        </div>
      </div>
    </section>
  );
}
