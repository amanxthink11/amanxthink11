import Section from "@/components/ui/Section";
import Tape from "@/components/ui/Tape";
import { FAQ } from "@/data/site-data";

const NOTE = ["bg-yellow", "bg-cyan", "bg-green", "bg-pink", "bg-lamp", "bg-paper"];
const TILT = ["lg:-rotate-1", "lg:rotate-1", "lg:rotate-[0.5deg]", "lg:-rotate-[0.5deg]", "lg:rotate-1", "lg:-rotate-1"];

/** Short, answer-first questions people (and AI assistants) ask about Aman. Mirrored in FAQPage JSON-LD. */
export default function Faq() {
  return (
    <Section
      id="faq"
      title="Answers"
      intro={<p>The questions people ask most, answered in a sentence or two.</p>}
    >
      <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FAQ.map(({ q, a }, i) => (
          <div
            key={q}
            data-reveal
            className={`relative p-6 text-tray shadow-paper sm:p-7 ${NOTE[i % NOTE.length]} ${TILT[i % TILT.length]}`}
          >
            <Tape className="-top-3 left-6 -rotate-3" />
            <dt className="font-sign text-xl leading-tight">{q}</dt>
            <dd className="mt-3 leading-relaxed">{a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
