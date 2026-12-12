"use client";

import { BlobProvider } from "@react-pdf/renderer";
import { ArrowUpRight, Download } from "lucide-react";
import { useState } from "react";
import type { Cv } from "@/types/cv";
import { CvPdf } from "./cv-pdf";

const fileName = "CV-Luis-Angel-Gutierrez-Cantuta-SAAR.pdf";
const actionClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary";
const secondaryActionClass = `${actionClass} border border-border bg-card text-foreground hover:text-tertiary`;

export default function PdfActions({ cv }: { cv: Cv }) {
  const [attempt, setAttempt] = useState(0);

  return (
    <BlobProvider key={attempt} document={<CvPdf cv={cv} />}>
      {({ url, loading, error }) => {
        if (error) {
          return (
            <div className="flex flex-wrap items-center gap-2">
              <p role="alert" className="text-sm text-destructive">No se pudo generar el PDF.</p>
              <button
                type="button"
                className={secondaryActionClass}
                onClick={() => setAttempt((previous) => previous + 1)}
              >
                Reintentar
              </button>
            </div>
          );
        }

        if (loading || !url) {
          return <p role="status" className="text-sm text-secondary">Preparando PDF…</p>;
        }

        return (
          <div className="flex flex-wrap gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryActionClass}
            >
              Abrir PDF <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={url}
              download={fileName}
              className={`${actionClass} bg-tertiary text-background hover:bg-tertiary-container`}
            >
              Descargar PDF <Download size={16} aria-hidden="true" />
            </a>
          </div>
        );
      }}
    </BlobProvider>
  );
}
