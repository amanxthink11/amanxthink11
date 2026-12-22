import ExternalLink from "@/components/ui/ExternalLink";
import SocialIcon from "@/components/ui/SocialIcon";
import Tape from "@/components/ui/Tape";
import { SOCIALS } from "@/data/site-data";

/** A paper note between Work and Skills that points to the YouTube channel. */
export default function AiVideos() {
  const youtube = SOCIALS.find((s) => s.icon === "youtube")!;

  return (
    <section id="ai-videos" aria-labelledby="ai-videos-heading" className="scroll-mt-20 overflow-clip pt-20 pb-28 sm:pt-24 sm:pb-32">
      <div className="container-page">
        <div
          data-reveal
          className="relative mx-auto max-w-4xl -rotate-1 bg-paper px-6 pt-10 pb-8 text-paper-ink shadow-paper sm:px-10 sm:pt-12 sm:pb-10"
        >
          <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
          <h2 id="ai-videos-heading" className="font-sign text-[clamp(1.6rem,4vw,2.75rem)] leading-[1.05] text-balance">
            AI for small business, in simple Hindi
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed">
            On YouTube I show small business owners how to use AI for everyday work: WhatsApp replies, Google reviews and
            daily accounts. Step by step, in simple Hindi.
          </p>
          <ExternalLink
            href={youtube.url}
            className="mt-6 gap-2 rounded-lg border-2 border-tray bg-red px-5 py-4 font-sign text-sm text-tray shadow-sticker transition-transform hover:rotate-2"
          >
            <SocialIcon name="youtube" className="size-4" />
            Watch on YouTube
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
