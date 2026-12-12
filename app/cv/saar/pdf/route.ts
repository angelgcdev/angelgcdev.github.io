import { cvPdfFileName } from "@/lib/cv-presentation";

export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });

  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: process.env.CV_BROWSER || "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 816, height: 1056 },
      reducedMotion: "reduce",
    });
    await page.emulateMedia({ media: "print" });
    const response = await page.goto(`http://localhost:${process.env.PORT || 3000}/cv/saar`, {
      waitUntil: "domcontentloaded",
    });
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
  } finally {
    await browser.close();
  }
}
