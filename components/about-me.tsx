import Image from "next/image";
import SectionTitle from "@/components/section-title";

export default function AboutMe() {
  return (
    <section id="aboutme" className="grid scroll-mt-28 items-center gap-8 py-12 sm:py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-20">
      <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden bg-card shadow-[0_0_36px_#5eece312] md:order-first">
        <Image
          src="/images/perfil.webp"
          alt="Luis Angel Gutierrez Cantuta"
          fill
          sizes="(max-width: 767px) 100vw, 480px"
          className="object-cover"
        />
      </div>
      <div className="row-start-1 md:row-auto">
        <SectionTitle>Sobre mí</SectionTitle>
        <p className="max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          Soy egresado de Ingeniería de Sistemas de la Universidad Pública de El Alto. En mis prácticas profesionales he trabajado en desarrollo de software, automatización y soporte informático. Busco nuevos desafíos donde pueda aplicar y seguir ampliando esos conocimientos.
        </p>
      </div>
    </section>
  );
}
