"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { cvPdfFileName } from "@/lib/cv-presentation";

export function CvDownloadButton({ className, iconFirst = false }: { className: string; iconFirst?: boolean }) {
  const [status, setStatus] = useState<"idle" | "generating" | "error">("idle");
  const isGenerating = status === "generating";

  async function downloadCv() {
    setStatus("generating");

    try {
      const [{ pdf }, { CvPdf }, { cvSaar }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./cv-pdf"),
        import("@/lib/cv-saar"),
      ]);

      const blob = await pdf(<CvPdf cv={cvSaar} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = cvPdfFileName;
      link.hidden = true;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={downloadCv}
        className={`${className} cursor-pointer disabled:cursor-progress focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary`}
        disabled={isGenerating}
        aria-busy={isGenerating}
      >
        <span>
          {isGenerating ? "Generando PDF…" : status === "error" ? "Reintentar descarga" : "Descargar CV"}
        </span>
        <Download
          size={iconFirst ? 18 : 15}
          className={iconFirst ? "order-first shrink-0" : "shrink-0"}
          aria-hidden="true"
        />
      </button>
      <span role="status" className="sr-only">
        {isGenerating ? "Generando el CV en PDF." : status === "error" ? "No se pudo generar el PDF." : ""}
      </span>
    </>
  );
}
