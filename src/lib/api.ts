import { Post, Comment } from "./types";

const BASE = "https://jsonplaceholder.typicode.com";

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${BASE}/posts`, {
    // cache on the server for 60s for a snappy UX
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  return res.json();
}

export async function getPost(id: string | number): Promise<Post> {
  const res = await fetch(`${BASE}/posts/${id}`, { next: { revalidate: 120 } });
  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }
  return res.json();
}

export async function getCommentsForPost(id: string | number): Promise<Comment[]> {
  const res = await fetch(`${BASE}/posts/${id}/comments`, { next: { revalidate: 120 } });
  if (!res.ok) {
    throw new Error("Failed to fetch comments");
  }
  return res.json();
}
