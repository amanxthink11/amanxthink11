import { toJsonLd } from "@/lib/structured-data";

/** Renders one JSON-LD graph. Each page passes its own (see src/lib/structured-data.ts). */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}
