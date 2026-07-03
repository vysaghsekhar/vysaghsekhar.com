import type { Metadata } from "next";
import { getAllWork } from "@/lib/content";
import { DashedList } from "@/components/lists/DashedList";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies from Vysagh Sekhar's design career.",
};

export default function WorkIndexPage() {
  const work = getAllWork();

  return (
    <div>
      <h2 className="sr-only">Selected work</h2>
      <DashedList
        label="Selected work"
        items={work.map((entry) => ({
          href: `/work/${entry.frontmatter.slug}`,
          index: entry.frontmatter.index,
          title: entry.frontmatter.company,
          meta: entry.frontmatter.projectType,
        }))}
      />
    </div>
  );
}
