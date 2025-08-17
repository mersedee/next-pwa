import { Suspense } from "react";
import { getPosts } from "@/lib/api";
import PostCard from "@/components/PostCard";
import { PostSkeleton } from "@/components/Skeletons";

async function PostsGrid() {
  const posts = await getPosts();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">Latest Posts</h1>
          <p className="mt-1 text-slate-400">
            Fetched from <code className="text-slate-300">/posts</code> with server components.
          </p>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <PostSkeleton key={i} />
            ))}
          </div>
        }
      >
        <PostsGrid />
      </Suspense>
    </section>
  );
}
