import pixels from "./pixel-details.module.css";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { CvDownloadButton } from "@/components/cv/cv-download-button";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate grid scroll-mt-24 items-center gap-8 pb-16 pt-12 sm:pb-20 sm:pt-16 md:min-h-[33rem] md:grid-cols-[1.14fr_0.86fr] lg:min-h-[37rem] lg:gap-12 lg:pb-24"
    >
      <div className="@container min-w-0">
        <p className="mb-4 font-semibold tracking-[0.12em] text-tertiary uppercase sm:mb-6">
          Desarrollador de Software
        </p>
        <h1
          id="hero-title"
          className="text-[clamp(2rem,11.5cqw,4.5rem)] leading-[1.02] font-bold tracking-[-0.06em]"
        >
          Luis Angel
          <span className="block">Gutierrez Cantuta</span>
        </h1>
        <p className="mt-6 max-w-[32rem] text-secondary">
          Desarrollo aplicaciones web con PHP y Laravel. Actualmente colaboro
          en un sistema de gestión de ventas e inventario en Importadora Miranda.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#portfolio"
            className={`${pixels.action} inline-flex min-h-12 items-center gap-2 bg-tertiary px-4 font-semibold text-background transition-colors hover:bg-[#a6fff9] active:bg-[#4bd9d2]`}
          >
            Ver proyectos <ArrowDown size={16} aria-hidden="true" />
          </a>
          <CvDownloadButton
            className="inline-flex min-h-12 items-center gap-2 font-semibold text-secondary underline decoration-secondary/45 underline-offset-4 transition-colors hover:text-tertiary"
          />
        </div>
      </div>
      <div className="portrait relative mx-auto aspect-[10/11] w-[86%] max-w-[23rem] md:w-full md:justify-self-end">
        <Image
          src="/images/perfil-sobre-mi.webp"
          alt="Retrato de Luis Angel Gutierrez Cantuta"
          fill
          preload
          sizes="(max-width: 767px) min(86vw, 368px), (max-width: 1023px) 43vw, 368px"
          className="object-cover object-top [mask-image:linear-gradient(black_70%,transparent)]"
        />
      </div>
    </section>
  );
}
