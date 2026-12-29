import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";

const POSTS_DIR = path.join(process.cwd(), "content/posts");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  draft: boolean;
};

function isValidSlug(slug: string) {
  return SLUG_PATTERN.test(slug);
}

function toIsoDate(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }

  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  return "";
}

function parsePost(slug: string, source: string): PostMeta {
  const { data } = matter(source);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date: toIsoDate(data.date),
    description: typeof data.description === "string" ? data.description : "",
    draft: data.draft === true,
  };
}

function includeDrafts() {
  return process.env.NODE_ENV !== "production";
}

export async function getPosts(): Promise<PostMeta[]> {
  "use cache";
  cacheLife("hours");

  const files = await fs.readdir(POSTS_DIR);
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, "");
        const source = await fs.readFile(path.join(POSTS_DIR, file), "utf8");
        return parsePost(slug, source);
      }),
  );

  return posts
    .filter((post) => includeDrafts() || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<PostMeta | null> {
  "use cache";
  cacheLife("hours");

  if (!isValidSlug(slug)) {
    return null;
  }

  try {
    const source = await fs.readFile(path.join(POSTS_DIR, `${slug}.mdx`), "utf8");
    const post = parsePost(slug, source);

    if (post.draft && !includeDrafts()) {
      return null;
    }

    return post;
  } catch {
    return null;
  }
}

export function formatDate(date: string) {
  if (!date) {
    return "";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
