import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LogoMark from "@/components/ui/LogoMark";
import { PROFILE } from "@/data/site-data";

/** The slim top bar on pages below the home page: logo home, plus one way back up. */
export default function SubpageHeader({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  return (
    <header id="top" className="border-b border-line bg-night/85">
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label={`${PROFILE.name}, home`} className="flex items-center gap-3">
          <LogoMark className="h-7 w-auto" />
          <span className="font-tag text-xl text-yellow">Aman</span>
        </Link>
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[0.8125rem] font-bold tracking-wide text-fog uppercase transition-colors hover:text-chalk"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
      </nav>
    </header>
  );
}
