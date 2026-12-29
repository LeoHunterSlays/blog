import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDate, getPost, getPosts } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

async function PostArticle({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const { default: Post } = await import(`@/content/posts/${slug}.mdx`);

  return (
    <article>
      <p className="text-sm text-muted">
        <Link href="/" className="hover:text-foreground">
          Writing
        </Link>
        <span className="mx-2">/</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.draft ? (
          <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-xs uppercase tracking-wide">
            Draft
          </span>
        ) : null}
      </p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight">{post.title}</h1>
      {post.description ? (
        <p className="mt-4 text-lg leading-8 text-muted">{post.description}</p>
      ) : null}
      <div className="prose prose-lg mt-10 max-w-none font-serif">
        <Post />
      </div>
    </article>
  );
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <Suspense
      fallback={
        <div>
          <p className="text-sm text-muted">Writing</p>
          <div className="mt-4 h-10 w-3/4 rounded bg-line/70" />
          <div className="mt-4 h-6 w-full rounded bg-line/50" />
        </div>
      }
    >
      <PostArticle params={params} />
    </Suspense>
  );
}
