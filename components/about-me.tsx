import Image from "next/image";
import SectionTitle from "@/components/section-title";

export default function AboutMe() {
  return (
    <section
      id="aboutme"
      className="grid scroll-mt-28 items-center gap-8 py-12 sm:py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-20"
    >
      <div>
        <SectionTitle>Sobre mí</SectionTitle>
        <p className="max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          Soy egresado de Ingeniería de Sistemas de la Universidad Pública de El
          Alto. En mis prácticas profesionales he trabajado en desarrollo de
          software, automatización y soporte informático. Busco nuevos desafíos
          donde pueda aplicar y seguir ampliando esos conocimientos.
        </p>
      </div>
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-2xl bg-linear-to-b from-[#30415c] to-[#233149] md:order-first md:mx-0">
        <Image
          src="/images/perfil-hero.webp"
          alt="Retrato de Luis Angel Gutierrez Cantuta con camisa y corbata"
          fill
          sizes="(max-width: 391px) calc(100vw - 40px), 352px"
          className="object-contain object-bottom pt-4 sm:pt-5"
        />
      </div>
    </section>
  );
}
