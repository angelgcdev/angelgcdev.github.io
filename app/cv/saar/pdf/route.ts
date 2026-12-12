import { cvPdfFileName } from "@/lib/cv-presentation";
import { join } from "node:path";
import type { Browser, Page } from "playwright-core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

let chromiumExecutable: Promise<string> | undefined;

async function launchOptions() {
  if (process.platform !== "linux" || process.env.CV_BROWSER) {
    return { channel: process.env.CV_BROWSER || "chrome" };
  }
  const { default: chromium } = await import("@sparticuz/chromium");
  chromiumExecutable ??= chromium.executablePath().catch((error: unknown) => {
    chromiumExecutable = undefined;
    throw error;
  });
  return { args: chromium.args, executablePath: await chromiumExecutable };
}

// Serve the prerendered HTML and its local assets directly, without a second
// request to the deployment or a dependency on its public URL.
async function loadProductionPreview(page: Page) {
  const origin = "https://cv.local";
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const path = url.pathname;
    let file: string;
    if (path === "/cv/saar") file = "build/cv-render/saar.html";
    else if (/^\/_next\/static\/(chunks|media)\/[\w.-]+\.(css|woff2)$/.test(path)) {
      file = path.replace("/_next/", "build/cv-render/");
    } else if (/^\/images\/(cv\/)?[\w-]+\.(png|svg)$/.test(path)) {
      file = `build/cv-render${path}`;
    } else return route.abort();
    try {
      await route.fulfill({ path: join(process.cwd(), file) });
    } catch (error) {
      console.error("No se pudo servir un archivo del CV:", file, error);
      await route.abort();
    }
  });
  return page.goto(`${origin}/cv/saar`, { waitUntil: "load" });
}

export async function GET() {
  let browser: Browser | undefined;
  try {
    const { chromium } = await import("playwright-core");
    browser = await chromium.launch(await launchOptions());
    const page = await browser.newPage({
      viewport: { width: 816, height: 1056 },
      reducedMotion: "reduce",
      javaScriptEnabled: false,
    });
    page.setDefaultTimeout(15_000);
    await page.emulateMedia({ media: "print" });
    const response = process.env.NODE_ENV === "production"
      ? await loadProductionPreview(page)
      : await page.goto(`http://localhost:${process.env.PORT || 3000}/cv/saar`, { waitUntil: "load" });
    if (!response?.ok()) throw new Error("No se pudo cargar el CV.");
    await page.waitForSelector("#cv-name");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (image) => {
        image.loading = "eager";
        return image.decode();
      }));
    });
    const pdf = await page.pdf({ format: "Letter", preferCSSPageSize: true, printBackground: true });
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${cvPdfFileName}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("No se pudo generar el PDF del CV:", error);
    return Response.json({ error: "No se pudo generar el PDF del CV." }, {
      status: 500,
      headers: { "Cache-Control": "no-store" },
    });
  } finally {
    await browser?.close().catch((error: unknown) => console.error("No se pudo cerrar Chromium:", error));
  }
}
