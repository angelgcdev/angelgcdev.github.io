"use client";

import { Check, Download, LoaderCircle, RotateCcw } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { cvPdfFileName, cvPdfUrl } from "@/lib/cv-presentation";

const icons = { idle: Download, generating: LoaderCircle, ready: Check, error: RotateCcw };

export function CvDownloadButton({ className, iconFirst = false, label = "Descargar CV" }: {
  className: string;
  iconFirst?: boolean;
  label?: string;
}) {
  const [status, setStatus] = useState<keyof typeof icons>("idle");
  const busy = status === "generating";
  const Icon = icons[status];
  const text = { idle: label, generating: "Generando PDF…", ready: "PDF listo", error: "Reintentar" };

  useEffect(() => {
    if (status !== "ready") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function download(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (busy) return;
    setStatus("generating");
    try {
      const response = await fetch(cvPdfUrl, { cache: "no-store" });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("application/pdf")) {
        throw new Error("No se pudo generar el PDF.");
      }
      const file = await response.blob();
      if (!file.size) throw new Error("El PDF está vacío.");
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = cvPdfFileName;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <a
        href={cvPdfUrl}
        download={cvPdfFileName}
        onClick={download}
        aria-busy={busy}
        aria-disabled={busy}
        className={`${className} aria-busy:cursor-progress`}
      >
        {text[status]}
        <Icon
          size={iconFirst ? 18 : 15}
          className={`shrink-0 ${iconFirst ? "order-first" : ""} ${busy ? "motion-safe:animate-spin" : ""}`}
          aria-hidden="true"
        />
      </a>
      <span role="status" className="sr-only">
        {status === "error" ? "No se pudo descargar el PDF. Vuelve a intentarlo." : status !== "idle" && text[status]}
      </span>
    </>
  );
}
