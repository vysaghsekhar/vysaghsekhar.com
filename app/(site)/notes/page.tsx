import type { Metadata } from "next";
import { getAllNotes } from "@/lib/content";
import { DashedList } from "@/components/lists/DashedList";

export const metadata: Metadata = {
  title: "Notes",
  description: "Writing on design, product, and craft from Vysagh Sekhar.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <div>
      <h2 className="sr-only">Notes</h2>
      <DashedList
        label="Notes"
        items={notes.map((entry) => ({
          href: `/notes/${entry.frontmatter.slug}`,
          index: formatDate(entry.frontmatter.date),
          title: entry.frontmatter.title,
          previewImage: {
            src: `/images/notes/${entry.frontmatter.slug}.jpg`,
            alt: "",
          },
        }))}
      />
    </div>
  );
}
