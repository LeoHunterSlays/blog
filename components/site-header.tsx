import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Writing" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-2xl items-baseline justify-between gap-6 px-6 py-6">
        <Link href="/" className="font-serif text-2xl tracking-tight text-foreground">
          {site.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/rss.xml"
            className="transition-colors hover:text-foreground"
          >
            RSS
          </a>
        </nav>
      </div>
    </header>
  );
}
