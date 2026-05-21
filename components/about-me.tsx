import Image from "next/image";

export default function AboutMe() {
  return (
    <section
      id="aboutme"
      className="bg-background min-h-screen scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 font-sans tracking-tighter">
          Acerca de mi
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded overflow-hidden border border-border/40 hover:border-tertiary/30 transition-colors duration-300">
              <Image
                src="/images/perfil.jpg"
                alt="Foto de perfil"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            <div>
              <p className="text-tertiary font-mono text-xs uppercase tracking-wider mb-2">
                ¡Hola! Yo soy
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-sans tracking-tight">
                Luis Angel Gutierrez Cantuta
              </h1>
            </div>
            
            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              <p>
                Egresado de la carrera de Ingeniería de Sistemas de la
                Universidad Pública de El Alto. He participado en actividades
                académicas y prácticas profesionales durante los últimos meses,
                fortaleciendo mis conocimientos técnicos y habilidades
                prácticas. Me encuentro abierto a nuevos desafíos que me
                permitan continuar desarrollando mis habilidades y aplicar mis
                conocimientos en entornos profesionales.
              </p>
              <p>
                ¡Gracias por su tiempo y consideración!
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center sm:justify-start pt-2">
              <a
                href="/documentos/CV-ANGELGCDEV.pdf"
                download
                className="inline-block px-6 py-3 border border-primary text-primary hover:bg-primary/10 font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Descargar CV
              </a>
              <a
                href="#contact"
                className="inline-block px-6 py-3 border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
