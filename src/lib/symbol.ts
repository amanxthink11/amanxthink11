import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** public/symbol.svg as a data URL, for the generated share images. */
export async function symbolDataUrl() {
  const svg = await readFile(join(process.cwd(), "public", "symbol.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}
