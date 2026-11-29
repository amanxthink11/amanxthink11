import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/blog";
import { logoDataUrl } from "@/lib/logo-svg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Blog post title card";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Street-sticker palette from globals.css.
const NIGHT = "#0b0d12";
const CHALK = "#eceef3";
const FOG = "#b9bfcc";
const YELLOW = "#e9ff2e";
const TRAY = "#07080b";
const PINK = "#ff3d8b";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  const title = post?.title ?? "Blog";
  const kicker = post?.kicker ?? "Guide";

  const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
  const [bungee, geist] = await Promise.all([font("Bungee-Regular.ttf"), font("Geist-Regular.ttf")]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "56px 64px 48px",
          background: NIGHT,
          backgroundImage: "radial-gradient(ellipse at 20% -10%, rgba(255,61,139,0.22), transparent 60%)",
          color: CHALK,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              background: YELLOW,
              color: TRAY,
              border: `3px solid ${TRAY}`,
              borderRadius: 10,
              fontFamily: "Bungee",
              fontSize: 26,
              transform: "rotate(-2deg)",
            }}
          >
            {kicker}
          </div>
        </div>

        <div style={{ display: "flex", fontFamily: "Bungee", fontSize: 64, lineHeight: 1.05, maxWidth: 1060 }}>{title}</div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, color: FOG }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
          <img src={logoDataUrl({ size: 64, padding: 0 })} width={64} height={64} alt="" />
          <span style={{ color: CHALK }}>Aman Singh</span>
          <span style={{ color: PINK }}>·</span>
          <span>amanxthink11.com/blog</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bungee", data: bungee, style: "normal", weight: 400 },
        { name: "Geist", data: geist, style: "normal", weight: 400 },
      ],
    },
  );
}
