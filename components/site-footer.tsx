import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
        <p>{site.handle}</p>
        <a
          href={site.github}
          className="transition-colors hover:text-foreground"
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
