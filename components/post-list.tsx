import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";

export function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return <p className="text-muted">No posts yet.</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {posts.map((post) => (
        <li key={post.slug} className="py-6 first:pt-0 last:pb-0">
          <article>
            <p className="text-sm text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.draft ? (
                <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-xs uppercase tracking-wide">
                  Draft
                </span>
              ) : null}
            </p>
            <h2 className="mt-2 font-serif text-2xl tracking-tight">
              <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                {post.title}
              </Link>
            </h2>
            {post.description ? (
              <p className="mt-2 leading-7 text-muted">{post.description}</p>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}
