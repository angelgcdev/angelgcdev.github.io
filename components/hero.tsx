import pixels from "./pixel-details.module.css";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { CvDownloadButton } from "@/components/cv/cv-download-button";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate grid min-h-[calc(100svh-4.5rem)] content-center items-center gap-6 pt-8 pb-16 md:grid-cols-[1.14fr_0.86fr] md:gap-8 md:pt-12 md:pb-24 lg:gap-12"
    >
      <div className="@container min-w-0">
        <p className="mb-4 flex items-center gap-3 font-medium text-tertiary before:h-px before:w-8 before:bg-current sm:text-lg">
          Desarrollador de Software
        </p>
        <h1
          id="hero-title"
          className="text-[clamp(2rem,11.25cqw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.05em]"
        >
          Luis Angel
          <span className="block">Gutierrez Cantuta</span>
        </h1>
        <p className="mt-5 max-w-[33rem] leading-relaxed text-secondary sm:text-lg/8">
          Desarrollo aplicaciones web con PHP y Laravel. Actualmente colaboro
          en un sistema de gestión de ventas e inventario en Importadora Miranda.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-4 max-[360px]:gap-x-2 max-[360px]:text-sm sm:gap-x-6 gap-y-2">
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
      <a
        href="#portfolio"
        aria-label="Bajar a proyectos"
        className="absolute bottom-2 left-1/2 grid size-12 -translate-x-1/2 place-items-center text-tertiary/75 hover:text-tertiary motion-safe:transition-transform motion-safe:hover:translate-y-1 md:bottom-5"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 12 12" fill="currentColor">
          <path d="M5 0h2v7h2V5h2v2H9v2H7v2H5V9H3V7H1V5h2v2h2z" />
        </svg>
      </a>
    </section>
  );
}
