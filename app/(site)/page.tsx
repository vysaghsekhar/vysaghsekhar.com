import Link from "next/link";
import { getAllWork, getAllNotes } from "@/lib/content";
import { DashedList } from "@/components/lists/DashedList";
import { siteConfig } from "@/lib/constants";

export default function HomePage() {
  const work = getAllWork().slice(0, 5);
  const notes = getAllNotes().slice(0, 5);

  return (
    <div className="space-y-16">
      <section>
        <p className="max-w-2xl text-2xl leading-snug sm:text-3xl">
          I&rsquo;m a designer who believes great design lives at the intersection of beauty and
          purpose, where visuals inspire and usability empowers. Over the years, I&rsquo;ve helped
          startups and global companies turn ideas into products that grow through thoughtful,
          impactful design.
        </p>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-meta">Selected work</h2>
          <Link href="/work" className="text-sm font-medium hover:underline">
            View all
          </Link>
        </div>
        <DashedList
          label="Selected work"
          items={work.map((entry) => ({
            href: `/work/${entry.frontmatter.slug}`,
            index: entry.frontmatter.index,
            title: entry.frontmatter.company,
            meta: entry.frontmatter.projectType,
          }))}
        />
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-meta">Latest notes</h2>
          <Link href="/notes" className="text-sm font-medium hover:underline">
            View all
          </Link>
        </div>
        {notes.length > 0 ? (
          <DashedList
            label="Latest notes"
            items={notes.map((entry, i) => ({
              href: `/notes/${entry.frontmatter.slug}`,
              index: String(i + 1).padStart(3, "0"),
              title: entry.frontmatter.title,
              previewImage: {
                src: `/images/notes/${entry.frontmatter.slug}.jpg`,
                alt: "",
              },
            }))}
          />
        ) : (
          <p className="text-meta">
            Notes are on their way — in the meantime, read past writing on{" "}
            <a
              href="https://vysagh.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Substack
            </a>
            .
          </p>
        )}
      </section>

      <p className="text-sm text-meta">
        Want the full picture of how {siteConfig.name} works? Read the{" "}
        <Link href="/manual" className="underline">
          manual
        </Link>
        .
      </p>
    </div>
  );
}
