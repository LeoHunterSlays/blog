import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function Home() {
  const posts = await getPosts();

  return (
    <div>
      <p className="max-w-xl font-serif text-3xl leading-tight tracking-tight text-foreground">
        {site.description}
      </p>
      <section className="mt-12">
        <h1 className="mb-6 text-sm uppercase tracking-[0.18em] text-muted">
          Writing
        </h1>
        <PostList posts={posts} />
      </section>
    </div>
  );
}
