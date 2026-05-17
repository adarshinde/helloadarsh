import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing — Adarsh Shinde",
  description: "Posts by Adarsh Shinde.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight">Writing</h1>
      <ul className="flex flex-col gap-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} className="group block">
              <p className="text-sm text-muted mb-1">
                {new Intl.DateTimeFormat("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }).format(new Date(post.date))}
              </p>
              <h2 className="font-medium group-hover:underline underline-offset-4 transition-all">
                {post.title}
              </h2>
              {post.excerpt && (
                <p className="text-sm text-muted mt-1">{post.excerpt}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
