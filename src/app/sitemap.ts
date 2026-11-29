import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_UPDATED, SITE_URL } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  // A fixed date, so crawlers see a change only when the content actually changed.
  const lastModified = new Date(SITE_UPDATED);
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...FEATURED_PROJECTS.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
