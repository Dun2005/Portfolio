import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <div className="container py-10">
      <article className="mx-auto max-w-3xl">
        <Link href="/blogs" className="text-sm font-medium underline underline-offset-4">
          All posts
        </Link>
        <header className="mt-8 border-b pb-6">
          <time dateTime={post.date} className="font-mono text-xs text-muted-foreground">
            {post.date}
          </time>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        </header>
        {post.sections.map((section) => (
          <section key={section.heading} className="mt-8 space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted-foreground">{paragraph}</p>
            ))}
          </section>
        ))}
        <section className="mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold tracking-tight">Sources</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
            {post.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="underline underline-offset-4">{source.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
