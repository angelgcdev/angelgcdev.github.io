import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, relative, sep } from "node:path";

// Next traces route dependencies before the prerendered CV is available.
// Include its HTML, styles and fonts in the PDF function, never a finished PDF.
const manifest = ".next/server/app/cv/saar/pdf/route.js.nft.json";
const trace = JSON.parse(await readFile(manifest, "utf8"));
const htmlPath = ".next/server/app/cv/saar.html";
const html = await readFile(htmlPath, "utf8");
const styles = Array.from(html.matchAll(/href="\/_next\/(static\/[^"]+\.css)"/g), ([, path]) => ".next/" + path);
if (!styles.length || !html.includes('id="cv-name"')) throw new Error("Falta la plantilla del CV.");
const fonts = (await readdir(".next/static/media"))
  .filter((file) => file.endsWith(".woff2"))
  .map((file) => `.next/static/media/${file}`);
const files = [htmlPath, ...styles, ...fonts].map((file) =>
  relative(dirname(manifest), file).split(sep).join("/")
);
trace.files = [...new Set([...trace.files, ...files])];
await writeFile(manifest, JSON.stringify(trace));
