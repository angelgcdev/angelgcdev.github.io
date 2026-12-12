import { Download } from "lucide-react";
import { cvPdfFileName, cvPdfUrl } from "@/lib/cv-presentation";

export function CvDownloadButton({ className, iconFirst = false, label = "Descargar CV" }: {
  className: string;
  iconFirst?: boolean;
  label?: string;
}) {
  return (
    <a href={cvPdfUrl} download={cvPdfFileName} className={className}>
      {label}
      <Download size={iconFirst ? 18 : 15} className={iconFirst ? "order-first" : undefined} aria-hidden="true" />
    </a>
  );
}
