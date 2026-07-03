import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { NoteEntry, NoteFrontmatter, WorkEntry, WorkFrontmatter } from "./types";

const WORK_DIR = path.join(process.cwd(), "content", "work");
const NOTES_DIR = path.join(process.cwd(), "content", "notes");

function readEntries<T>(dir: string): { frontmatter: T; content: string }[] {
  const files = fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    return { frontmatter: data as T, content };
  });
}

export function getAllWork(): WorkEntry[] {
  return readEntries<WorkFrontmatter>(WORK_DIR).sort((a, b) =>
    a.frontmatter.index.localeCompare(b.frontmatter.index)
  );
}

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return getAllWork().find((entry) => entry.frontmatter.slug === slug);
}

export function getAllNotes(): NoteEntry[] {
  return readEntries<NoteFrontmatter>(NOTES_DIR).sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

export function getNoteBySlug(slug: string): NoteEntry | undefined {
  return getAllNotes().find((entry) => entry.frontmatter.slug === slug);
}
