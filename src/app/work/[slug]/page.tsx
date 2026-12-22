import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ProjectVisual from "@/components/ProjectVisual";
import SubpageHeader from "@/components/SubpageHeader";
import SiteFooter from "@/components/sections/SiteFooter";
import ExternalLink from "@/components/ui/ExternalLink";
import SocialIcon from "@/components/ui/SocialIcon";
import Tape from "@/components/ui/Tape";
import { FEATURED_PROJECTS, PROFILE, SITE_UPDATED } from "@/data/site-data";
import { postsForProduct } from "@/lib/blog";
import { projectGraph } from "@/lib/structured-data";

// Only the featured projects exist; any other slug is a 404 rather than a render at request time.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

// Which product's guides suit each project page: the GST guide helps IND BillBook users as much as Billzo's.
const GUIDES_FROM: Record<string, "quickqr" | "billzo"> = { quickqr: "quickqr", billzo: "billzo", "ind-billbook": "billzo" };

const findProject = (slug: string) => FEATURED_PROJECTS.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};

  const title = `${project.name}: ${project.tagline.replace(/\.$/, "")}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} · ${PROFILE.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      siteName: PROFILE.name,
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description: project.summary, creator: "@amanxthink11" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const updated = new Date(SITE_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const guides = GUIDES_FROM[project.slug] ? postsForProduct(GUIDES_FROM[project.slug]) : [];

  return (
    <>
      <JsonLd data={projectGraph(project)} />
      <SubpageHeader backHref="/#work" backLabel="All work" />

      <main id="main" className="bg-shutter">
        <article className="container-page py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="label-sign text-fog-2">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-chalk">
                  {PROFILE.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#work" className="hover:text-chalk">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-chalk">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="label-sign text-red">{project.status}</p>
              <h1 className="mt-3 font-sign text-[clamp(3rem,8vw,6rem)] leading-[0.9] text-chalk">{project.name}</h1>
              <p className="mt-4 font-sign text-[clamp(1.2rem,2.4vw,1.6rem)] leading-tight text-yellow">
                {project.tagline}
              </p>
              {/* Answer-first summary: the passage search engines and AI assistants are most likely to quote. */}
              <p className="mt-6 text-lg leading-relaxed text-chalk">{project.summary}</p>
              <p className="mt-4 leading-relaxed text-fog">{project.description}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ExternalLink
                  href={project.primaryLink.url}
                  className="justify-center rounded-lg border-2 border-tray bg-yellow px-5 py-3.5 font-sign text-sm text-tray shadow-sticker transition-transform hover:-rotate-2"
                >
                  {project.primaryLink.label}
                </ExternalLink>
                {(project.sourceUrl ?? project.websiteUrl) && (
                  <ExternalLink
                    href={project.sourceUrl ?? project.websiteUrl}
                    className="justify-center gap-2 rounded-lg border-2 border-tray bg-green px-5 py-3.5 font-sign text-sm text-tray shadow-sticker transition-transform hover:rotate-2"
                  >
                    {project.sourceUrl && <SocialIcon name="github" className="size-4" />}
                    {project.sourceUrl ? "Source on GitHub" : "Visit the website"}
                  </ExternalLink>
                )}
              </div>
            </div>

            <div className="relative bg-paper p-3 pb-5 shadow-paper lg:col-span-6 lg:rotate-1">
              <Tape className="-top-3 -left-4 -rotate-[35deg]" />
              <Tape className="-top-3 -right-4 rotate-[35deg]" />
              <ProjectVisual project={project} />
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section aria-labelledby="highlights-heading" className="lg:col-span-7">
              <h2 id="highlights-heading" className="font-sign text-3xl text-chalk">
                What makes it different
              </h2>
              <ul className="mt-6 space-y-4">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-fog">
                    <Check className="mt-1 size-5 shrink-0 text-green" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            <aside className="relative bg-paper p-6 text-paper-ink shadow-paper lg:col-span-5 lg:-rotate-1">
              <h2 className="font-sign text-xl">Facts</h2>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
                <dt className="font-bold">Built by</dt>
                <dd>
                  <Link href="/" className="underline decoration-2 underline-offset-2 hover:text-red">
                    {PROFILE.name}
                  </Link>
                  , co-founder of IND Tech Mark
                </dd>
                <dt className="font-bold">Platform</dt>
                <dd>{project.operatingSystem}</dd>
                <dt className="font-bold">Price</dt>
                <dd>{project.price}</dd>
                <dt className="font-bold">At a glance</dt>
                <dd>{project.proof}</dd>
                <dt className="font-bold">Stack</dt>
                <dd>{project.stack.join(", ")}</dd>
                <dt className="font-bold">Updated</dt>
                <dd>
                  <time dateTime={SITE_UPDATED}>{updated}</time>
                </dd>
              </dl>
            </aside>
          </div>

          {guides.length > 0 && (
            <section aria-labelledby="guides-heading" className="mt-20">
              <h2 id="guides-heading" className="font-sign text-3xl text-chalk">
                Guides
              </h2>
              <ul className="mt-6 space-y-3">
                {guides.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-bold text-fog underline decoration-line-strong underline-offset-4 transition-colors hover:text-yellow"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="Other projects" className="mt-20 border-t border-line pt-10">
            <p className="label-sign text-fog-2">More from {PROFILE.name}</p>
            <ul className="mt-4 flex flex-wrap gap-4">
              {FEATURED_PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="font-sign text-2xl text-chalk transition-colors hover:text-yellow">
                    {p.name}: {p.tagline}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
