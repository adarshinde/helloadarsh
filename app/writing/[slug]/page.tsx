import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { useMDXComponents } from "@/components/mdx-components";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.title} — Adarsh Shinde`,
    description: post.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const components = useMDXComponents({});

  const { content } = await compileMDX({
    source: post.content,
    components,
  });

  return (
    <article className="flex flex-col gap-6">
      <div>
        <Link
          href="/writing"
          className="text-sm text-muted hover:text-foreground transition-colors"
        >
          ← Writing
        </Link>
      </div>
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{post.title}</h1>
        <p className="text-sm text-muted">
          {new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }).format(new Date(post.date))}
        </p>
      </header>
      <div className="flex flex-col">{content}</div>
    </article>
  );
}
