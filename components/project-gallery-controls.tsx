import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectGalleryControlsProps } from "@/types/project";

const controlClass = "grid min-h-11 min-w-11 place-items-center rounded-sm text-tertiary hover:bg-tertiary/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-tertiary disabled:opacity-50";

export default function ProjectGalleryControls({ current, total, previous, next, disabled }: ProjectGalleryControlsProps) {
  return (
    <div className="flex shrink-0 items-center justify-between border-t border-tertiary/20 px-1">
      <button type="button" aria-label="Captura anterior" className={controlClass} disabled={disabled} onClick={previous}>
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <span aria-live="polite" className="text-xs tabular-nums text-secondary">
        <span className="sr-only">Captura </span>{current + 1} / {total}
      </span>
      <button type="button" aria-label="Captura siguiente" className={controlClass} disabled={disabled} onClick={next}>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
