import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70svh] flex-col items-start justify-center py-20">
      <h1 className="max-w-3xl text-[length:var(--text-title)] font-extrabold leading-[1.05] tracking-[-0.03em]">
        That page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
        The link may be out of date. Try the work index instead.
      </p>
      <div className="mt-8">
        <Button href="/work">See my work</Button>
      </div>
    </div>
  );
}
