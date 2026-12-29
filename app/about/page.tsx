import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.handle}.`,
};

export default function AboutPage() {
  return (
    <article>
      <h1 className="font-serif text-4xl tracking-tight">About</h1>
      <div className="mt-6 space-y-4 text-lg leading-8 text-foreground">
        <p>
          This is the personal site for{" "}
          <a
            href={site.github}
            className="text-accent underline-offset-4 hover:underline"
            rel="noreferrer"
            target="_blank"
          >
            {site.handle}
          </a>
          . It is for blogging mainly, and potentially beyond.
        </p>
        <p>
          Posts are Markdown files in the{" "}
          <a
            href={site.repo}
            className="text-accent underline-offset-4 hover:underline"
            rel="noreferrer"
            target="_blank"
          >
            blog repository
          </a>
          . A push to <code className="font-mono text-base">main</code> publishes
          the site.
        </p>
      </div>
    </article>
  );
}
