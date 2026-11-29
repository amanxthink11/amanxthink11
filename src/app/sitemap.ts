import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_UPDATED, SITE_URL } from "@/data/site-data";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed dates, so crawlers see a change only when the content actually changed.
  const lastModified = new Date(SITE_UPDATED);
  const posts = getAllPosts();

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...FEATURED_PROJECTS.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/blog`,
      lastModified: posts[0] ? new Date(posts[0].lastUpdated ?? posts[0].date) : lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: post.url,
      lastModified: new Date(post.lastUpdated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
