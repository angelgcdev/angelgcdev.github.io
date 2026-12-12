import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CvDownload } from "@/components/cv/cv-download";
import { CvPreview } from "@/components/cv/cv-preview";
import { cvSaar } from "@/lib/cv-saar";
import background from "@/app/background.module.css";
import styles from "./cv.module.css";

export const metadata: Metadata = {
  title: "CV de Luis Angel Gutierrez Cantuta | SAAR",
  robots: { index: false, follow: false },
};

export default function SaarCvPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className={`${background.background} ${styles.page} min-h-screen px-4 pt-4 pb-12 sm:px-8 sm:pt-7 print:p-0`}>
      <div className="mx-auto max-w-[62rem]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al portafolio
          </Link>
          <CvDownload />
        </div>
        <CvPreview cv={cvSaar} />
      </div>
    </main>
  );
}
