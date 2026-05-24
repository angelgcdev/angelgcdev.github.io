import Image from "next/image";

export default function AboutMe() {
  return (
    <section id="aboutme" className="bg-background scroll-mt-[10vh] flex">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Acerca de mí
        </h2>
        <div className="flex flex-col md:flex-row lg:flex-col gap-12 items-center max-w-2xl mx-auto">
          <div className="relative md:w-1/3 lg:w-full">
            <Image
              src="/images/perfil.webp"
              alt="Luis Angel Gutierrez Cantuta"
              width={1200}
              height={800}
              className="
      rounded-xl
      object-cover
      brightness-90
      contrast-110
    "
            />

            <div
              className="
      absolute inset-0
      rounded-xl
      bg-tertiary/10
      mix-blend-soft-light
    "
            />
          </div>

          <div className="space-y-4 text-secondary text-body-md leading-relaxed max-w-2xl flex-1 lg:mx-auto">
            <p>
              Soy Egresado de la carrera de Ingeniería de Sistemas de la
              Universidad Pública de El Alto. He participado en actividades
              académicas y prácticas profesionales durante los últimos meses,
              fortaleciendo mis conocimientos técnicos y habilidades prácticas.
              Me encuentro abierto a nuevos desafíos que me permitan continuar
              desarrollando mis habilidades y aplicar mis conocimientos en
              entornos profesionales.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/documentos/CV-ANGELGCDEV.pdf"
                download
                className="inline-block px-6 py-3 border border-tertiary text-tertiary hover:bg-tertiary/10 font-mono text-label-md uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Descargar CV
              </a>
              <a
                href="#contact"
                className="inline-block px-6 py-3 border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground font-mono text-label-md uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Contáctame
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
