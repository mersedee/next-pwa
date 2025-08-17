import { redirect } from "next/navigation";

export default function PostsIndex() {
  // Redirect to post/1 to satisfy the explicit requirement even if someone visits /posts
  redirect("/posts/1");
}
