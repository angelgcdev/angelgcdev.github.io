import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate grid scroll-mt-24 items-center gap-9 pb-12 pt-14 sm:pt-16 md:min-h-[33rem] md:grid-cols-[1.14fr_0.86fr] lg:min-h-[37rem] lg:gap-12"
    >
      <div className="@container min-w-0">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-tertiary uppercase sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-tertiary" />
          Desarrollador de Software
        </p>
        <h1
          id="hero-title"
          className="text-[clamp(2.35rem,11.4cqw,4.85rem)] leading-[1.02] font-bold tracking-[-0.06em]"
        >
          Luis Angel
          <span className="mt-1 block">Gutierrez Cantuta</span>
        </h1>
        <p className="mt-6 max-w-[32rem] text-base leading-relaxed text-secondary sm:text-lg">
          Desarrollo aplicaciones web con PHP y Laravel. Actualmente colaboro
          en un sistema de gestión de ventas e inventario en Importadora Miranda.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href="#portfolio"
            className="inline-flex min-h-12 items-center gap-3 rounded-md bg-tertiary px-5 text-sm font-semibold text-background transition-colors hover:bg-[#a6fff9] active:bg-[#4bd9d2]"
          >
            Ver proyectos <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            href="/documentos/CV-ANGELGCDEV.pdf"
            download
            className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-secondary underline decoration-secondary/45 underline-offset-4 transition-colors hover:text-tertiary"
          >
            Descargar CV <Download size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="relative mx-auto aspect-[10/11] w-[86%] max-w-[23rem] overflow-hidden rounded-2xl bg-[#1b283f] md:w-full md:justify-self-end">
        <Image
          src="/images/perfil-sobre-mi.webp"
          alt="Retrato de Luis Angel Gutierrez Cantuta"
          fill
          preload
          sizes="(max-width: 767px) min(86vw, 368px), (max-width: 1023px) 43vw, 368px"
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
