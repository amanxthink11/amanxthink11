import BackToTop from "@/components/BackToTop";
import RevealOnScroll from "@/components/RevealOnScroll";
import About from "@/components/sections/About";
import AiVideos from "@/components/sections/AiVideos";
import Blog from "@/components/sections/Blog";
import JsonLd from "@/components/JsonLd";
import Contact from "@/components/sections/Contact";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Principles from "@/components/sections/Principles";
import SiteFooter from "@/components/sections/SiteFooter";
import SiteNav from "@/components/sections/SiteNav";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import TapeMarquee from "@/components/ui/TapeMarquee";
import { TOOLKIT } from "@/data/site-data";
import { homeGraph } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <SiteNav />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Work />
        <AiVideos />
        {/* Paper tape across the top edge of the Skills panel. */}
        <div className="relative z-10 -my-10">
          <TapeMarquee words={TOOLKIT} variant="paper" />
        </div>
        <Skills />
        <Principles />
        <Blog />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <RevealOnScroll />
      <BackToTop />
    </>
  );
}
