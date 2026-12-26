import Link from "next/link";
import { profile } from "@/content/profile";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <Link href="/" className="py-2 text-lg font-bold tracking-[-0.02em]">
          {profile.shortName}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  link.href === "/contact"
                    ? "ml-3 inline-flex min-h-10 items-center rounded-lg bg-court px-4 font-semibold text-white transition-colors hover:bg-court-deep"
                    : "inline-flex min-h-10 items-center rounded-lg px-3 font-medium text-soft transition-colors hover:text-ink"
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <MobileMenu links={NAV_LINKS} />
      </nav>
    </header>
  );
}
