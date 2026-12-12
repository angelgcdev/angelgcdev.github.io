import { ArrowUpRight } from "lucide-react";
import pixels from "@/components/pixel-details.module.css";
import { cvPdfUrl } from "@/lib/cv-presentation";
import { CvDownloadButton } from "./cv-download-button";

const action = `${pixels.action} inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-semibold transition-colors focus-visible:outline-tertiary`;

export function CvDownload() {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer" className={`${action} bg-card hover:text-tertiary`}>
        Abrir PDF <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <CvDownloadButton label="Descargar PDF" className={`${action} bg-tertiary text-background hover:bg-tertiary-container`} />
    </div>
  );
}
