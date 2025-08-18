import {Suspense} from "react";
import type {Metadata} from "next";
import {getCommentsForPost, getPost} from "@/lib/api";
import {CommentSkeleton} from "@/components/Skeletons";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
    const {id} = await params;
    const post = await getPost(id);
    return {
        title: `${post.title} · Post ${post.id}`,
        description: post.body,
    };
}

async function PostDetails({id}: { id: string }) {
    const post = await getPost(id);
    return (
        <article className="card p-6">
            <div className="flex items-center gap-3">
                <div className="badge">Post #{post.id}</div>
                <div className="badge">User {post.userId}</div>
            </div>
            <h1 className="mt-3 text-2xl font-semibold">{post.title}</h1>
            <p className="mt-3 text-slate-300 leading-7">{post.body}</p>
        </article>
    );
}

async function Comments({id}: { id: string }) {
    const comments = await getCommentsForPost(id);
    return (
        <div className="space-y-4">
            {comments.map((c) => (
                <div key={c.id} className="card p-4">
                    <div className="flex items-center justify-between">
                        <div className="font-medium">{c.name}</div>
                        <div className="text-xs text-slate-400">{c.email}</div>
                    </div>
                    <p className="mt-2 text-slate-300">{c.body}</p>
                </div>
            ))}
        </div>
    );
}

export default async function PostPage({params}: Props) {
    const {id} = await params;
    return (
        <section className="space-y-6">
            <Suspense fallback={<div className="space-y-4">
                <div className="skeleton h-8 w-2/3"/>
                <div className="skeleton h-24 w-full"/>
            </div>}>
                <PostDetails id={id}/>
            </Suspense>
            <div>
                <h2 className="mb-3 text-xl font-semibold">Comments</h2>
                <Suspense
                    fallback={
                        <div className="space-y-3">
                            {Array.from({length: 4}).map((_, i) => (
                                <CommentSkeleton key={i}/>
                            ))}
                        </div>
                    }
                >
                    <Comments id={id}/>
                </Suspense>
            </div>
        </section>
    );
}
