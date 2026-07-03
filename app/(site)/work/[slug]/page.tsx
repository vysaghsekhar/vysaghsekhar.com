import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllWork, getWorkBySlug } from "@/lib/content";
import { WorkDetailHero } from "@/components/work/WorkDetailHero";
import { WorkImageGrid } from "@/components/work/WorkImageGrid";
import { MetadataTable } from "@/components/work/MetadataTable";
import { AccomplishmentsList } from "@/components/work/AccomplishmentsList";

export function generateStaticParams() {
  return getAllWork().map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWorkBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.company,
    description: entry.frontmatter.overview,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getWorkBySlug(slug);
  if (!entry) notFound();

  const { frontmatter } = entry;
  const { content } = await compileMDX({ source: entry.content });

  return (
    <article className="space-y-8">
      <WorkDetailHero image={frontmatter.heroImage} />
      <WorkImageGrid images={frontmatter.images} />
      <MetadataTable
        rows={[
          { label: "Client", value: frontmatter.client },
          { label: "Project Type", value: frontmatter.projectType },
          { label: "Timeline", value: frontmatter.timeline },
          { label: "Overview", value: frontmatter.overview },
        ]}
      />
      <div className="prose prose-neutral max-w-none">{content}</div>
      <AccomplishmentsList items={frontmatter.accomplishments} />
    </article>
  );
}
