import Image from "next/image";
import SectionTitle from "@/components/section-title";

export default function AboutMe() {
  return (
    <section
      id="aboutme"
      className="grid scroll-mt-28 items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16"
    >
      <div>
        <SectionTitle>Sobre mí</SectionTitle>
        <p data-reveal="right" className="max-w-xl text-secondary">
          Soy egresado de Ingeniería de Sistemas de la Universidad Pública de El
          Alto. En mi pasantía en Importadora Miranda trabajo con PHP y Laravel
          en módulos de ventas, inventario y reportes. También tengo experiencia
          en automatización y soporte informático.
        </p>
      </div>
      <div data-reveal="left" className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden bg-linear-to-b from-[#30415c] to-[#233149] md:order-first md:mx-0">
        <Image
          src="/images/perfil-hero.webp"
          alt="Retrato de Luis Angel Gutierrez Cantuta con camisa y corbata"
          fill
          sizes="(max-width: 391px) calc(100vw - 40px), 352px"
          className="object-contain object-bottom pt-4 sm:pt-6"
        />
      </div>
    </section>
  );
}
