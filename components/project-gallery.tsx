"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import ProjectGalleryControls from "@/components/project-gallery-controls";
import ProjectImagePreview from "@/components/project-image-preview";
import type { ProjectScreenshot } from "@/types/project";

export default function ProjectGallery({ screenshots }: { screenshots: readonly ProjectScreenshot[] }) {
  const [viewport, carousel] = useEmblaCarousel({ loop: true });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!carousel) return;

    const updateCurrent = () => setCurrent(carousel.selectedScrollSnap());
    carousel.on("select", updateCurrent).on("reInit", updateCurrent);

    return () => {
      carousel.off("select", updateCurrent).off("reInit", updateCurrent);
    };
  }, [carousel]);

  return (
    <div className="flex h-full flex-col" role="group" aria-label="Capturas del proyecto">
      <div ref={viewport} className="min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {screenshots.map(({ src, alt }, index) => (
            <div key={src} aria-hidden={current !== index} className="relative min-w-0 flex-[0_0_100%]">
              <ProjectImagePreview src={src} alt={alt} active={current === index} screenshots={screenshots} index={index} />
            </div>
          ))}
        </div>
      </div>
      <ProjectGalleryControls
        current={current}
        total={screenshots.length}
        previous={() => carousel?.scrollPrev(window.matchMedia("(prefers-reduced-motion: reduce)").matches)}
        next={() => carousel?.scrollNext(window.matchMedia("(prefers-reduced-motion: reduce)").matches)}
        disabled={!carousel}
      />
    </div>
  );
}
