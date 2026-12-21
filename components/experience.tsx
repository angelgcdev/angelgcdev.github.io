import SectionTitle from "@/components/section-title";

const experiences = [
  {
    period: "12 de octubre de 2026 – actualidad",
    title: "Pasante de Desarrollo de Software | Importadora Miranda",
    description: [
      "Colaboro con el equipo de desarrollo en módulos de ventas e inventario, con funcionalidades de reserva de stock, consultas y reportes.",
      "Desarrollo y mantengo APIs e integraciones para consultar existencias, actualizar precios y dar seguimiento a pedidos. Trabajo con ramas y pull requests en GitHub.",
      "Finalización prevista a inicios de enero de 2027.",
    ],
    technologies: "PHP, Laravel 11, Git y GitHub.",
  },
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

export default function Experience() {
  return (
    <section id="experience">
      <SectionTitle>Experiencia</SectionTitle>
      <ol className="space-y-10 sm:space-y-16">
        {experiences.map(({ period, title, description, technologies }) => (
          <li data-reveal="left" key={title} className="grid gap-3 lg:grid-cols-[17rem_1fr] lg:gap-8">
            <p className="flex items-start gap-3 text-sm/6 font-medium text-tertiary tabular-nums before:mt-2 before:size-2 before:shrink-0 before:bg-current lg:pt-1">{period}</p>
            <div>
              <h3 className="text-xl sm:text-headline-md font-semibold tracking-tight">{title}</h3>
              <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-secondary">
                {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {technologies && <p className="mt-4 text-sm/6 font-medium text-foreground/90">{technologies}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
