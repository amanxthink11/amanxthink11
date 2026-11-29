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
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
