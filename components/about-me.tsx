export default function AboutMe() {
  return (
    <section
      id="aboutme"
      className="bg-background scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col gap-6">
            <div>
              <p className="text-tertiary font-mono text-xs uppercase tracking-wider mb-2">
                ¡Hola! Yo soy
              </p>
              <h1 className="text-4xl sm:text-6xl font-bold text-foreground font-sans tracking-tight mb-6">
                Luis Angel Gutierrez Cantuta
              </h1>
            </div>
            
            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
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

            <div className="flex flex-wrap gap-4 pt-4">
               <a
                 href="/documentos/CV-ANGELGCDEV.pdf"
                 download
                 className="inline-block px-6 py-3 border border-tertiary text-tertiary hover:bg-tertiary/10 font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
               >
                 Descargar CV
               </a>
               <a
                 href="#contact"
                 className="inline-block px-6 py-3 border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
               >
                 Contáctame
               </a>
            </div>
          </div>
        </div>
      </section>
  );
}
