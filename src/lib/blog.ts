import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { SITE_URL } from "@/data/site-data";

/**
 * Blog posts live in content/blog/<slug>/<slug>.md, the same files the blog skill's
 * delivery gates render and review. Everything is read at build time.
 */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  lastUpdated?: string;
  author: string;
  kicker?: string;
  ogImageAlt: string;
  tags: string[];
  url: string;
  readingMinutes: number;
  wordCount: number;
}

export interface Post extends PostMeta {
  html: string;
}

/** Same subset of YAML the blog renderer accepts: flat `key: value` pairs and `  - item` lists. */
function parseFrontmatter(raw: string): { data: Record<string, string | string[]>; body: string } {
  const text = raw.replace(/\r\n/g, "\n");
  if (!text.startsWith("---")) return { data: {}, body: text };
  const end = text.indexOf("\n---", 3);
  if (end === -1) return { data: {}, body: text };

  const data: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of text.slice(3, end).split("\n")) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    if (line.startsWith("  - ") && listKey) {
      (data[listKey] as string[]).push(line.slice(4).trim().replace(/^["']|["']$/g, ""));
      continue;
    }
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (value) {
      data[key] = value.replace(/^["']|["']$/g, "");
      listKey = null;
    } else {
      data[key] = [];
      listKey = key;
    }
  }
  return { data, body: text.slice(end + 4).replace(/^\n+/, "") };
}

const str = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

/** Words in the rendered text, the way readers (and the renderer's wordCount) count them. */
function countWords(html: string) {
  const text = html
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

const markdown = new Marked({ gfm: true });

/** Same-site absolute links become relative, so they stay on whichever host serves the page. */
function localiseLinks(html: string) {
  return html.replaceAll(`href="${SITE_URL}/`, 'href="/');
}

function readPost(slug: string): Post | null {
  const file = path.join(BLOG_DIR, slug, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf8"));
  const html = localiseLinks(markdown.parse(body, { async: false }));
  const wordCount = countWords(html);

  return {
    slug,
    title: str(data.title),
    description: str(data.description),
    date: str(data.date),
    lastUpdated: str(data.lastUpdated) || undefined,
    author: str(data.author) || "Aman Singh",
    kicker: str(data.kicker) || undefined,
    ogImageAlt: str(data.og_image_alt) || str(data.title),
    tags: Array.isArray(data.tags) ? data.tags : [],
    url: `${SITE_URL}/blog/${slug}`,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 200)),
    html,
  };
}

/** Every post, newest first. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readPost(entry.name))
    .filter((post): post is Post => post !== null && Boolean(post.title))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getPost(slug: string): Post | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

/** Long dates in the Indian English style used across the site, e.g. "29 November 2026". */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The tool each post naturally leads to, shown in a card under the article. */
export interface PostCta {
  product: "quickqr" | "billzo";
  name: string;
  body: string;
  href: string;
  label: string;
}

export const POST_CTA: Record<string, PostCta> = {
  "upi-qr-code-for-shop": {
    product: "quickqr",
    name: "QuickQR",
    body: "Turn your UPI ID into a printable counter code in your browser, with a readability check before you download.",
    href: "https://quickqr.amanxthink11.com/upi-qr-code-generator",
    label: "Open the UPI QR generator",
  },
  "google-review-qr-code": {
    product: "quickqr",
    name: "QuickQR",
    body: "Paste your Google review link and print it as a counter stand, with a readability check before you download.",
    href: "https://quickqr.amanxthink11.com/google-review-qr-code-generator",
    label: "Open the review QR generator",
  },
  "gst-invoice-format": {
    product: "billzo",
    name: "Billzo",
    body: "Free, open-source billing for Windows that creates GST tax invoices offline, on A4 or thermal paper.",
    href: "/work/billzo",
    label: "See Billzo",
  },
};

/** Posts that lead to a given product, for the related-guides list on its project page. */
export function postsForProduct(product: PostCta["product"]) {
  return getAllPosts().filter((post) => POST_CTA[post.slug]?.product === product);
}
