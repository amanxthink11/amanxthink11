# Fonts for the generated share image

`src/app/opengraph-image.tsx` renders with Satori, which needs raw `.ttf` files (the site itself loads fonts through `next/font`).

| File | Source | License |
|---|---|---|
| `InstrumentSerif-Italic.ttf` | [google/fonts](https://github.com/google/fonts/tree/main/ofl/instrumentserif) | SIL Open Font License 1.1 (`OFL.txt`) |
| `Geist-Regular.ttf` | Copied from `next/dist/compiled/@vercel/og` (Vercel's Geist) | SIL Open Font License 1.1 |
| `Bungee-Regular.ttf` | [google/fonts](https://github.com/google/fonts/tree/main/ofl/bungee), used by the blog share images in `src/app/blog/[slug]/opengraph-image.tsx` | SIL Open Font License 1.1 |
