import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllNotes, getNoteBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllNotes().map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getNoteBySlug(slug);
  if (!entry) return {};
  return { title: entry.frontmatter.title };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getNoteBySlug(slug);
  if (!entry) notFound();

  const { frontmatter } = entry;
  const { content } = await compileMDX({ source: entry.content });
  const date = new Date(frontmatter.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="space-y-6">
      <header className="space-y-2 border-b border-dashed border-hairline pb-6">
        <h1 className="text-3xl font-bold leading-tight">{frontmatter.title}</h1>
        <p className="text-sm text-meta">
          {date} &middot;{" "}
          <a href={frontmatter.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
            Originally published on Substack
          </a>
        </p>
      </header>
      <div className="prose prose-neutral max-w-none">{content}</div>
    </article>
  );
}
