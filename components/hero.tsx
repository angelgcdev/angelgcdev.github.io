import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate grid scroll-mt-24 items-center gap-2 pb-8 pt-14 sm:pt-16 md:min-h-[33rem] md:grid-cols-[0.9fr_1.1fr] md:pb-9 lg:min-h-[37rem]">
      <div className="relative z-10">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-tertiary uppercase sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-tertiary" />
          Ingeniero de Sistemas
        </p>
        <h1 id="hero-title" className="text-[clamp(2.55rem,6.2vw,5.35rem)] leading-[0.99] font-bold tracking-[-0.06em]">
          Luis Angel
          <span className="mt-2 block">Gutierrez Cantuta</span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-secondary sm:text-lg">
          Desarrollo aplicaciones web y soluciones de automatización.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#portfolio" className="inline-flex min-h-12 items-stretch border border-tertiary bg-[#12224a]/75 text-xs font-bold tracking-wider uppercase shadow-[0_0_22px_#5eece323] transition-colors hover:bg-[#214466] active:bg-[#254b70]">
            <span className="flex items-center px-4 sm:px-5">Ver proyectos</span>
            <span aria-hidden="true" className="grid w-10 place-items-center border-l border-tertiary/35 bg-tertiary/15 text-tertiary"><ArrowDown size={16} /></span>
          </a>
          <a href="/documentos/CV-ANGELGCDEV.pdf" download className="inline-flex min-h-12 items-center gap-3 border border-tertiary/55 bg-background/40 px-4 text-xs font-bold tracking-wider uppercase transition-colors hover:border-tertiary hover:bg-tertiary/10 active:bg-tertiary/20 sm:px-5">
            Descargar CV <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="pointer-events-none relative -mx-4 mt-5 aspect-[4/3] md:mt-0 md:mr-0 md:-ml-[10%] lg:-mr-10">
        <div className="absolute inset-x-[6%] inset-y-[-3%] rounded-full bg-[radial-gradient(ellipse_at_center,#1788bc66,transparent_72%)]" />
        <div aria-hidden="true" className="absolute inset-0 motion-safe:animate-orbit-reveal">
          <div className="absolute inset-x-[9%] inset-y-[-4%] -rotate-18 rounded-[50%] border border-[#65bdf6]/30" />
          <div className="absolute inset-x-[2%] inset-y-[17%] hidden rotate-28 rounded-[50%] border border-dashed border-[#65bdf6]/30 md:block" />
          <div className="absolute inset-x-[15%] inset-y-[3%] hidden rotate-45 rounded-[50%] border border-[#6c92ec]/20 md:block" />
        </div>
        <div className="absolute top-1/2 left-1/2 aspect-square w-[66%] max-w-[25rem] -translate-1/2 overflow-hidden rounded-full shadow-[0_0_58px_#42caff52,0_0_100px_#15599366]">
          <Image
            src="/images/perfil.webp"
            alt="Retrato de Luis Angel Gutierrez Cantuta"
            fill
            preload
            sizes="(max-width: 767px) 66vw, (max-width: 1279px) 38vw, 400px"
            className="object-cover object-[center_16%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#0a153780)]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0">
          <span className="absolute top-[12%] right-[23%] size-1.5 rounded-full bg-[#cefaff] opacity-45 shadow-[0_0_12px_#5eece3] motion-safe:animate-star-twinkle motion-safe:[animation-delay:200ms]" />
          <span className="absolute top-[37%] left-[13%] size-1 rounded-full bg-[#b2e7ff] opacity-45 shadow-[0_0_10px_#5eece3] motion-safe:animate-star-twinkle motion-safe:[animation-delay:480ms]" />
          <span className="absolute right-[16%] bottom-[12%] size-1.5 rounded-full bg-[#cefaff] opacity-45 shadow-[0_0_12px_#5eece3] motion-safe:animate-star-twinkle motion-safe:[animation-delay:760ms]" />
        </div>
      </div>
    </section>
  );
}
