import {
  FAQ,
  FEATURED_PROJECTS,
  PROFILE,
  SITE_CREATED,
  SITE_UPDATED,
  SITE_URL,
  SOCIALS,
  TOOLKIT,
  type FeaturedProject,
} from "@/data/site-data";

// Stable @id values let every page point at the same entities instead of repeating them.
export const IDS = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  indTechMark: `${SITE_URL}/#indtechmark`,
  think11: `${SITE_URL}/#think11`,
  project: (slug: string) => `${SITE_URL}/work/${slug}#software`,
};

export const projectUrl = (slug: string) => `${SITE_URL}/work/${slug}`;

const person = {
  "@type": "Person",
  "@id": IDS.person,
  name: PROFILE.name,
  givenName: "Aman",
  familyName: "Singh",
  alternateName: [PROFILE.fullName, "amanxthink11"],
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE.avatar}`,
  email: `mailto:${PROFILE.email}`,
  jobTitle: "Co-founder & CEO, Software Engineer",
  description: PROFILE.description,
  nationality: { "@type": "Country", name: "India" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  knowsAbout: [...TOOLKIT, "SaaS", "Offline-first software", "UPI payments", "GST invoicing", "Open source"],
  knowsLanguage: ["en", "hi"],
  sameAs: SOCIALS.map((s) => s.url),
  worksFor: { "@id": IDS.indTechMark },
};

const organizations = [
  {
    "@type": "Organization",
    "@id": IDS.indTechMark,
    name: "IND Tech Mark Private Limited",
    alternateName: "IND Tech Mark",
    url: "https://indtechmark.com",
    foundingDate: "2023-11-28",
    foundingLocation: { "@type": "Place", name: "Patna, Bihar, India" },
    founder: { "@id": IDS.person },
    sameAs: ["https://www.linkedin.com/company/indtechmark"],
  },
  {
    "@type": "Organization",
    "@id": IDS.think11,
    name: "Think11",
    foundingDate: "2020",
    description: "Fantasy sports platform for cricket and football.",
    founder: { "@id": IDS.person },
    sameAs: ["https://www.linkedin.com/company/think11app"],
  },
];

export function softwareEntity(p: FeaturedProject) {
  return {
    "@type": "SoftwareApplication",
    "@id": IDS.project(p.slug),
    name: p.name,
    description: p.summary,
    url: projectUrl(p.slug),
    sameAs: [p.primaryLink.url, p.websiteUrl, p.sourceUrl].filter(Boolean),
    applicationCategory: p.applicationCategory,
    operatingSystem: p.operatingSystem,
    ...(p.license ? { license: p.license } : {}),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    ...(p.screenshot ? { screenshot: `${SITE_URL}${p.screenshot.src}` } : {}),
    author: { "@id": IDS.person },
    publisher: { "@id": IDS.indTechMark },
  };
}

const website = {
  "@type": "WebSite",
  "@id": IDS.website,
  url: SITE_URL,
  name: PROFILE.name,
  description: PROFILE.description,
  inLanguage: "en-IN",
  publisher: { "@id": IDS.person },
};

/** Everything the home page describes: a profile page about Aman, his companies, products and FAQ. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: `${PROFILE.name}, founder & software engineer`,
        inLanguage: "en-IN",
        dateCreated: SITE_CREATED,
        dateModified: SITE_UPDATED,
        isPartOf: { "@id": IDS.website },
        mainEntity: { "@id": IDS.person },
      },
      person,
      ...organizations,
      ...FEATURED_PROJECTS.map(softwareEntity),
      website,
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

/** A project page: the app itself, the page about it and its breadcrumb trail. */
export function projectGraph(p: FeaturedProject) {
  const url = projectUrl(p.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: `${p.name}: ${p.tagline}`,
        description: p.summary,
        inLanguage: "en-IN",
        dateModified: SITE_UPDATED,
        isPartOf: { "@id": IDS.website },
        about: { "@id": IDS.project(p.slug) },
        author: { "@id": IDS.person },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      softwareEntity(p),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PROFILE.name, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

const BLOG_ID = `${SITE_URL}/blog#blog`;

interface BlogPostData {
  slug: string;
  title: string;
  description: string;
  date: string;
  lastUpdated?: string;
  tags: string[];
  url: string;
  wordCount: number;
}

/** The blog index: a Blog that lists every post. */
export function blogIndexGraph(posts: BlogPostData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    url: `${SITE_URL}/blog`,
    name: `${PROFILE.name}'s blog`,
    description: "Practical guides for Indian small businesses on UPI payments, QR codes, GST billing and Google reviews.",
    inLanguage: "en-IN",
    author: { "@id": IDS.person },
    publisher: { "@id": IDS.person },
    isPartOf: { "@id": IDS.website },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${p.url}#post`,
      headline: p.title,
      url: p.url,
      datePublished: p.date,
    })),
  };
}

/** One post: the article, its author and a breadcrumb back to the blog. */
export function blogPostGraph(p: BlogPostData) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${p.url}#post`,
        headline: p.title,
        description: p.description,
        url: p.url,
        mainEntityOfPage: p.url,
        image: `${p.url}/opengraph-image`,
        datePublished: p.date,
        dateModified: p.lastUpdated ?? p.date,
        inLanguage: "en-IN",
        keywords: p.tags.join(", "),
        wordCount: p.wordCount,
        author: { "@id": IDS.person },
        publisher: { "@id": IDS.person },
        isPartOf: { "@id": BLOG_ID },
      },
      {
        "@type": "Person",
        "@id": IDS.person,
        name: PROFILE.name,
        url: SITE_URL,
        jobTitle: "Co-founder & CEO, Software Engineer",
        sameAs: SOCIALS.map((s) => s.url),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${p.url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PROFILE.name, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: p.title, item: p.url },
        ],
      },
    ],
  };
}

/** Serialises JSON-LD safely for a <script> tag (no closing-tag injection). */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
