import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href?: string;
  variant?: keyof typeof variants;
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  download?: boolean | string;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold " +
  "transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary: "bg-court text-white hover:bg-court-deep",
  outline: "border border-control text-ink hover:border-ink hover:bg-tint",
  /* for use on the green contact band */
  inverse: "bg-white text-court-deep hover:bg-court-pale focus-visible:outline-white",
} as const;

export function Button({ href, variant = "primary", children, type = "button", disabled, download }: Props) {
  const className = `${base} ${variants[variant]}`;

  if (href) {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a href={href} className={className} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    if (download) {
      return (
        <a href={href} className={className} download={download === true ? "" : download}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} disabled={disabled}>
      {children}
    </button>
  );
}
