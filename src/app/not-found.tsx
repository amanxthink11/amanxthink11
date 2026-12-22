import type { Metadata } from "next";
import Link from "next/link";
import SubpageHeader from "@/components/SubpageHeader";
import SiteFooter from "@/components/sections/SiteFooter";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const LINKS = [
  { href: "/#work", label: "Work", color: "bg-yellow" },
  { href: "/blog", label: "Blog", color: "bg-cyan" },
  { href: "/#contact", label: "Contact", color: "bg-green" },
];

export default function NotFound() {
  return (
    <>
      <SubpageHeader backHref="/" backLabel="Home" />
      <main id="main" className="bg-shutter">
        <div className="container-page py-24 sm:py-32">
          <p className="label-sign text-red">404 · Clean bowled</p>
          <h1 className="mt-4 font-sign text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] text-chalk">This page isn&apos;t here</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">
            The link may be old or mistyped. One of these should get you where you were going.
          </p>
          <ul className="mt-10 flex flex-wrap gap-4">
            {LINKS.map(({ href, label, color }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`inline-flex rounded-lg border-2 border-tray px-5 py-3 font-sign text-sm text-tray shadow-sticker transition-transform hover:-rotate-2 ${color}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
