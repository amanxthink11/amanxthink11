import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import SubpageHeader from "@/components/SubpageHeader";
import SiteFooter from "@/components/sections/SiteFooter";
import Tape from "@/components/ui/Tape";
import { PROFILE } from "@/data/site-data";
import { POST_CTA, formatDate, getAllPosts, getPost } from "@/lib/blog";
import { blogPostGraph } from "@/lib/structured-data";

// Only posts in content/blog exist; anything else is a 404 rather than a render at request time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}`, types: { "application/rss+xml": "/blog/rss.xml" } },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      siteName: PROFILE.name,
      locale: "en_IN",
      publishedTime: post.date,
      modifiedTime: post.lastUpdated ?? post.date,
      authors: [PROFILE.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, creator: "@amanxthink11" },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const cta = POST_CTA[post.slug];
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd data={blogPostGraph(post)} />
      <SubpageHeader backHref="/blog" backLabel="All posts" />

      <main id="main" className="bg-shutter">
        <article className="container-page py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="label-sign text-fog-2">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-chalk">
                  {PROFILE.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-chalk">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>

          <header className="mx-auto mt-10 max-w-3xl">
            {post.kicker && <p className="label-sign text-red">{post.kicker}</p>}
            <h1 className="mt-3 font-sign text-[clamp(2.1rem,5.5vw,3.75rem)] leading-[0.98] text-chalk">{post.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-fog">{post.description}</p>
            <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-y border-line py-3 text-sm text-fog-2">
              <span>
                By{" "}
                <Link href="/#about" className="font-bold text-chalk hover:text-yellow">
                  {post.author}
                </Link>
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.lastUpdated && post.lastUpdated !== post.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated <time dateTime={post.lastUpdated}>{formatDate(post.lastUpdated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>

          {/* Trusted, build-time content from content/blog, converted from Markdown. */}
          <div className="post-body mx-auto mt-10 max-w-3xl" dangerouslySetInnerHTML={{ __html: post.html }} />

          {cta && (
            <aside
              aria-label={`Try ${cta.name}`}
              className="relative mx-auto mt-16 max-w-3xl rounded-xl border-2 border-tray bg-yellow p-6 text-tray shadow-sticker sm:p-8"
            >
              <Tape className="-top-3 right-8 rotate-3" />
              <p className="label-sign">Try it free</p>
              <p className="mt-2 font-sign text-2xl leading-tight">{cta.name}</p>
              <p className="mt-2 max-w-xl leading-relaxed">{cta.body}</p>
              <a
                href={cta.href}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border-2 border-tray bg-tray px-4 py-2.5 font-sign text-sm text-yellow transition-transform hover:-rotate-2"
              >
                {cta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </aside>
          )}

          {related.length > 0 && (
            <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-5xl">
              <h2 id="related-heading" className="font-sign text-3xl text-chalk">
                More guides
              </h2>
              <ul className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
                {related.map((p, i) => (
                  <li key={p.slug}>
                    <PostCard post={p} index={i} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
