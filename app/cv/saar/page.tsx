import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CvDownload } from "@/components/cv/cv-download";
import { CvPreview } from "@/components/cv/cv-preview";
import { cvSchema } from "@/types/cv";

export const metadata: Metadata = {
  title: "CV de Luis Angel Gutierrez Cantuta | SAAR",
  robots: { index: false, follow: false },
};

async function readLocalCv() {
  try {
    const file = await readFile(join(process.cwd(), ".local", "cv-saar.json"), "utf8");
    const result = cvSchema.safeParse(JSON.parse(file));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export default async function SaarCvPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  const cv = await readLocalCv();

  return (
    <main className="min-h-screen bg-background px-3 py-5 text-foreground sm:px-6 sm:py-8">
      <div className="mx-auto max-w-[51rem]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-secondary transition-colors hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al portafolio
          </Link>
          {cv && <CvDownload cv={cv} />}
        </div>
        {cv ? (
          <CvPreview cv={cv} />
        ) : (
          <div className="rounded-lg border border-border bg-card p-6 sm:p-10">
            <h1 className="text-2xl font-semibold">El CV local no está disponible</h1>
            <p className="mt-2 text-sm text-secondary">
              Revisa que el archivo <code>.local/cv-saar.json</code> exista y tenga el formato indicado en el README.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
