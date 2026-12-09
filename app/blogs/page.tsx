import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Short reads on software engineering, DevOps, and technology.",
};

export default function BlogsPage() {
  return (
    <div className="container py-8">
      <PageHeader title="Blogs" subtitle={metadata.description ?? undefined} />

      <div className="grid max-w-3xl gap-4">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-lg border bg-card p-5 sm:p-6">
            <time dateTime={post.date} className="font-mono text-xs text-muted-foreground">
              {post.date}
            </time>
            <h2 className="mt-2 text-lg font-semibold tracking-tight">
              <Link href={`/blogs/${post.slug}`} className="hover:underline underline-offset-4">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
