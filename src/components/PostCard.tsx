import Link from "next/link";
import type { Post } from "@/lib/types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="card p-5 hover:shadow-xl hover:shadow-brand-500/10 transition-shadow">
      <div className="flex items-start gap-3">
        <div className="badge">Post #{post.id}</div>
      </div>
      <h3 className="mt-3 line-clamp-2 text-xl font-semibold text-white/90">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-slate-300/90">{post.body}</p>
      <div className="mt-4 flex items-center justify-between">
        <Link
          href={`/posts/${post.id}`}
          className="btn btn-primary"
        >
          Read more
        </Link>
        <span className="text-xs text-slate-400">User {post.userId}</span>
      </div>
    </article>
  );
}
