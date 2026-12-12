import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CvDownload } from "@/components/cv/cv-download";
import { CvPreview } from "@/components/cv/cv-preview";
import { cvSaar } from "@/lib/cv-saar";

export const metadata: Metadata = {
  title: "CV de Luis Angel Gutierrez Cantuta | SAAR",
  robots: { index: false, follow: false },
};

export default function SaarCvPage() {
  if (process.env.NODE_ENV !== "development") notFound();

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
          <CvDownload cv={cvSaar} />
        </div>
        <CvPreview cv={cvSaar} />
      </div>
    </main>
  );
}
