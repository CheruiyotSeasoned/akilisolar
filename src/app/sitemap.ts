import type { MetadataRoute } from "next";
import { nestedLegalDocs } from "@/lib/legal";
import { siteUrl } from "@/lib/seo";

type Entry = [path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly"];

// /login is deliberately left out: it is a portal page, not search content.
const routes: Entry[] = [
  ["/", 1, "weekly"],
  ["/residential", 0.9, "monthly"],
  ["/commercial", 0.9, "monthly"],
  ["/financing", 0.8, "monthly"],
  ["/cold-rooms", 0.9, "monthly"],
  ["/power-backup", 0.9, "monthly"],
  ["/appliances", 0.9, "monthly"],
  ["/shop", 0.8, "monthly"],
  ["/portfolio", 0.8, "monthly"],
  ["/portfolio/chagika", 0.7, "monthly"],
  ["/profile", 0.8, "monthly"],
  ["/about", 0.7, "monthly"],
  ["/contact", 0.7, "yearly"],
  ["/news", 0.6, "weekly"],
  ["/team", 0.5, "monthly"],
  ["/career", 0.5, "monthly"],
  ["/legal", 0.3, "yearly"],
  ["/policy", 0.3, "yearly"],
  ["/terms", 0.3, "yearly"],
  ...nestedLegalDocs.map((doc): Entry => [`/legal/${doc.slug}`, 0.2, "yearly"]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(([path, priority, changeFrequency]) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
