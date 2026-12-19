import type { MetadataRoute } from "next";
import { getAllSoftware } from "@/lib/software";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function absoluteUrl(path: string): string {
  return `${SITE_URL.replace(/\/+$/, "")}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/", changeFrequency: "daily", priority: 1 },
    { path: "/software", changeFrequency: "daily", priority: 0.9 },
    { path: "/compare", changeFrequency: "weekly", priority: 0.8 },
    { path: "/checkup", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  ] as const;

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const softwareEntries: MetadataRoute.Sitemap = getAllSoftware().map(
    (software) => ({
      url: absoluteUrl(`/software/${software.slug}`),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticEntries, ...softwareEntries];
}
