import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import SubpageHeader from "@/components/SubpageHeader";
import SiteFooter from "@/components/sections/SiteFooter";
import { PROFILE } from "@/data/site-data";
import { getAllPosts } from "@/lib/blog";
import { blogIndexGraph } from "@/lib/structured-data";

const description =
  "Practical guides for Indian small businesses on UPI payments, QR codes, GST billing and Google reviews, checked against official sources.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    title: `Blog · ${PROFILE.name}`,
    description,
    url: "/blog",
    type: "website",
    siteName: PROFILE.name,
    locale: "en_IN",
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={blogIndexGraph(posts)} />
      <SubpageHeader backHref="/" backLabel="Home" />
      <main id="main" className="bg-shutter">
        <div className="container-page py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="label-sign text-fog-2">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-chalk">
                  {PROFILE.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-chalk">
                Blog
              </li>
            </ol>
          </nav>

          <h1 className="mt-8 font-sign text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] text-chalk">Blog</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fog">
            Guides for the shops, cafes and clinics I build software for: UPI payments, QR codes, GST billing and Google
            reviews. Every rule in them is checked against the official source, and each post says when.
          </p>

          <ul className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <PostCard post={post} index={i} as="h2" />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
