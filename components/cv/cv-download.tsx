"use client";

import dynamic from "next/dynamic";
import type { Cv } from "@/types/cv";

const PdfActions = dynamic(() => import("./cv-pdf-actions"), {
  ssr: false,
  loading: () => <p role="status" className="text-sm text-secondary">Preparando PDF…</p>,
});

export function CvDownload({ cv }: { cv: Cv }) {
  return <PdfActions cv={cv} />;
}
