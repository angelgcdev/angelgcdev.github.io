"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ProjectGalleryControls from "@/components/project-gallery-controls";
import type { ProjectImagePreviewProps } from "@/types/project";

export default function ProjectImagePreview({ src, alt, active = true, screenshots, index = 0 }: ProjectImagePreviewProps) {
  const [current, setCurrent] = useState(index);
  const total = screenshots?.length || 1;
  const preview = screenshots?.[current] ?? { src, alt };
  const label = total > 1 ? "Ver capturas" : "Ver captura";

  function move(offset: number) {
    setCurrent((position) => (position + offset + total) % total);
  }

  return (
    <Dialog.Root onOpenChange={(open) => { if (open) setCurrent(index); }}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`${label}: ${alt}`}
          tabIndex={active ? undefined : -1}
          className="group/preview relative block size-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-inset"
        >
          <Image
            src={src}
            alt=""
            fill
            draggable={false}
            sizes="(max-width: 639px) 85vw, (max-width: 1023px) 42vw, 325px"
            className="pointer-events-none object-contain"
          />
          <span className="absolute top-2 right-2 inline-flex min-h-8 items-center gap-1.5 rounded-sm border border-tertiary/40 bg-background/95 px-2 text-xs font-semibold text-tertiary group-hover/preview:bg-tertiary group-hover/preview:text-background">
            {label}<Maximize2 size={14} aria-hidden="true" />
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 flex h-[min(86dvh,54rem)] w-[calc(100%-1rem)] max-w-6xl -translate-1/2 flex-col rounded-md border border-tertiary/35 bg-background p-2 shadow-2xl sm:p-4"
          onKeyDown={(event) => {
            if (total < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <div className="mb-2 flex min-h-11 shrink-0 items-center justify-between gap-3">
            <Dialog.Title className="pl-2 text-sm font-semibold sm:text-base">{preview.alt}</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Cerrar vista previa" className="grid size-11 shrink-0 place-items-center rounded-sm text-tertiary hover:bg-tertiary/10 focus-visible:outline-2 focus-visible:outline-tertiary">
                <X size={22} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <div className="relative min-h-0 flex-1 bg-[#0a1938]">
            <Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 1168px) 95vw, 1120px" className="object-contain" />
          </div>
          {total > 1 && <ProjectGalleryControls current={current} total={total} previous={() => move(-1)} next={() => move(1)} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
