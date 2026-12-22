import { CONTACT_LINKS, FAQ, FEATURED_PROJECTS, MILESTONES, PROFILE, SIDE_PROJECTS, SITE_URL, TOOLKIT } from "@/data/site-data";
import { getAllPosts } from "@/lib/blog";

// Built once at build time from the same data as the page, so it never drifts from the site.
export const dynamic = "force-static";

function buildLlmsTxt() {
  const lines = [
    `# ${PROFILE.name}`,
    "",
    `> ${PROFILE.description}`,
    "",
    `${PROFILE.name} (${PROFILE.fullName}, @amanxthink11) is based in ${PROFILE.location}. Contact: ${PROFILE.email}.`,
    "",
    "## Products",
    "",
    ...FEATURED_PROJECTS.map((p) => `- [${p.name}](${SITE_URL}/work/${p.slug}): ${p.summary} ${p.sourceUrl ? `Source: ${p.sourceUrl}` : `Website: ${p.websiteUrl ?? p.primaryLink.url}`}`),
    "",
    "## Blog",
    "",
    ...getAllPosts().map((p) => `- [${p.title}](${p.url}): ${p.description}`),
    "",
    "## Career",
    "",
    ...MILESTONES.map((m) => `- ${m.year}, ${m.title}: ${m.body}`),
    "",
    "## Frequently asked",
    "",
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
    "## Profiles",
    "",
    `- [Portfolio](${SITE_URL})`,
    ...CONTACT_LINKS.map((s) => `- [${s.label}](${s.url})`),
    "",
    "## Optional",
    "",
    `- Toolkit: ${TOOLKIT.join(", ")}`,
    // QuickQR and Billzo are already under Products.
    ...SIDE_PROJECTS.filter((s) => !FEATURED_PROJECTS.some((p) => p.name === s.name)).map((p) => `- ${p.name} (${p.kind}): ${p.description}${p.url ? ` ${p.url}` : ""}`),
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
