import type { MetadataRoute } from "next";
import { getAllWork, getAllNotes } from "@/lib/content";

const BASE_URL = "https://www.vysaghsekhar.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/notes", "/manual"].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const workRoutes = getAllWork().map((entry) => ({
    url: `${BASE_URL}/work/${entry.frontmatter.slug}`,
    lastModified: new Date(),
  }));

  const noteRoutes = getAllNotes().map((entry) => ({
    url: `${BASE_URL}/notes/${entry.frontmatter.slug}`,
    lastModified: new Date(entry.frontmatter.date),
  }));

  return [...staticRoutes, ...workRoutes, ...noteRoutes];
}
