export const site = {
  name: "Leo",
  handle: "LeoHunterSlays",
  title: "Leo",
  description: "Notes from LeoHunterSlays. For blogging mainly, and potentially beyond.",
  github: "https://github.com/LeoHunterSlays",
  repo: "https://github.com/LeoHunterSlays/blog",
} as const;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
