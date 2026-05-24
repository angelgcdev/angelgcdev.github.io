const experiences = [
  {
    period: "2025",
    title: "Proyecto de Grado | Importadora Miranda",
    description: [
      "Desarrollo de un sistema de automatización orientado a facilitar las interacciones en redes sociales como TikTok y Facebook.",
      "El proyecto tuvo como objetivo apoyar al área de marketing mediante la automatización de vistas, reacciones, comentarios y compartidos, con el fin de aumentar el alcance del contenido comercial de la empresa y mejorar su posicionamiento dentro de los algoritmos de las plataformas sociales.",
      "Además, se implementó una arquitectura de comunicación en tiempo real para la coordinación de dispositivos Android encargados de ejecutar las automatizaciones de manera distribuida.",
    ],
    technologies:
      "Kotlin, Android Accessibility Service, NestJS, Next.js, Socket.IO y PostgreSQL.",
  },
  {
    period: "2025 (Enero - Marzo)",
    title: "Instituto Tecnologico Boliviano",
    description: [
      "Trabajo enfocado principalmente en el mantenimiento y soporte tecnico del laboratorio de informatica de la institucion.",
      "Se realizaron tareas de diagnostico, configuracion y mantenimiento de equipos, ademas de brindar apoyo tecnico en el entorno informatico institucional para garantizar el correcto funcionamiento de los recursos tecnologicos.",
    ],
  },
  {
    period: "2024 (Junio - Diciembre)",
    title: "Posgrado UPEA",
    description: [
      "Practicas profesionales realizadas en el area de sistemas y desarrollo de software.",
      "Durante este periodo, se desarrollo un prototipo orientado a automatizar la publicacion de contenido institucional en Facebook, con el proposito de optimizar el trabajo del area de marketing y agilizar la difusion de contenido en redes sociales.",
    ],
    technologies: "JavaScript, Node.js, Express.js, HTML, CSS y PostgreSQL.",
  },
];

function parseTechnologies(technologies?: string) {
  if (!technologies) return [];
  return technologies
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export default function Experience() {
  return (
    <section id="experience" className="bg-background scroll-mt-[10vh] py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Experiencia
        </h2>

        <p className="mx-auto max-w-2xl text-secondary/90 text-body-md leading-relaxed mb-10">
          A continuacion, se presentan algunos de los proyectos, practicas
          profesionales y experiencias tecnicas desarrolladas en el area de
          sistemas, automatizacion y soporte informatico.
        </p>

        <div className="mx-auto max-w-3xl flex flex-col gap-4">
          {experiences.map((experience) => {
            const technologies = parseTechnologies(experience.technologies);

            return (
              <article
                key={`${experience.period}-${experience.title}`}
                className="group transition-all duration-300 grid grid-cols-[1fr_3fr] gap-2 px-4 py-4 hover:bg-surface-container-low/40 rounded-md"
              >
                <p className="text-label-md font-mono uppercase tracking-wider text-secondary md:pt-1">
                  {experience.period}
                </p>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-4 md:text-2xl group-hover:text-tertiary transition-colors duration-300">
                    {experience.title}
                  </h3>

                  <div className="space-y-3">
                    {experience.description.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-secondary text-label-md leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-tertiary/10 px-3 py-1 font-mono text-code text-tertiary transition-colors hover:bg-tertiary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
