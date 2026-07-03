export interface WorkImage {
  src: string;
  alt: string;
}

export interface WorkFrontmatter {
  slug: string;
  index: string;
  company: string;
  title: string;
  years: string;
  client: string;
  projectType: string;
  timeline: string;
  overview: string;
  heroImage: WorkImage;
  images: WorkImage[];
  accomplishments: string[];
}

export interface WorkEntry {
  frontmatter: WorkFrontmatter;
  content: string;
}

export interface NoteFrontmatter {
  slug: string;
  title: string;
  date: string;
  sourceUrl: string;
}

export interface NoteEntry {
  frontmatter: NoteFrontmatter;
  content: string;
}
