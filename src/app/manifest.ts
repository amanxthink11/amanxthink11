import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name}, founder & software engineer`,
    short_name: PROFILE.name,
    description: PROFILE.description,
    start_url: "/",
    display: "browser",
    background_color: "#0b0d12",
    theme_color: "#0b0d12",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
