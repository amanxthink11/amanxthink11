import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/site-data";
import { logoDataUrl } from "@/lib/logo-svg";

export const alt = `${PROFILE.name}, founder and software engineer from Patna, India`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Street-sticker palette from globals.css.
const NIGHT = "#0b0d12";
const TRAY = "#07080b";
const CHALK = "#eceef3";
const FOG = "#b9bfcc";
const PAPER = "#f4f1ea";
const YELLOW = "#e9ff2e";
const PINK = "#ff3d8b";
const CYAN = "#22d3ff";

const PRODUCTS = [
  { name: "Reply Monk", color: YELLOW, tilt: "-2deg" },
  { name: "IND BillBook", color: CYAN, tilt: "1.5deg" },
  { name: "QuickQR", color: PINK, tilt: "-1deg" },
];

/** The site's share card: name and role on the left, the taped polaroid from the hero on the right. */
export default async function OpenGraphImage() {
  const asset = (...path: string[]) => readFile(join(process.cwd(), ...path));
  const [bungee, geist, photo] = await Promise.all([
    asset("assets/fonts", "Bungee-Regular.ttf"),
    asset("assets/fonts", "Geist-Regular.ttf"),
    asset("public", PROFILE.avatar),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "0 72px",
          background: NIGHT,
          backgroundImage: "radial-gradient(ellipse at 20% -10%, rgba(255,61,139,0.25), transparent 60%)",
          color: CHALK,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
          <img src={logoDataUrl({ size: 72, padding: 0 })} width={72} height={72} alt="" />
          <div style={{ display: "flex", marginTop: 16, fontFamily: "Bungee", fontSize: 80, lineHeight: 1 }}>{PROFILE.name}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: FOG }}>{PROFILE.role}</div>
          <div style={{ display: "flex", gap: 14, marginTop: 40 }}>
            {PRODUCTS.map(({ name, color, tilt }) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  padding: "10px 16px",
                  background: color,
                  color: TRAY,
                  borderRadius: 10,
                  fontFamily: "Bungee",
                  fontSize: 22,
                  transform: `rotate(${tilt})`,
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 44, fontSize: 28, color: YELLOW }}>amanxthink11.com</div>
        </div>

        <div style={{ display: "flex", padding: "16px 16px 64px", background: PAPER, transform: "rotate(3deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
          <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={340} height={340} alt="" />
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
