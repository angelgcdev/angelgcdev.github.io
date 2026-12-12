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
    <section id="experience" className="scroll-mt-28">
      <SectionTitle>Experiencia</SectionTitle>
      <ol className="ml-2 space-y-5 border-l border-tertiary/35 pl-5 sm:pl-8">
        {experiences.map(({ period, title, description, technologies }) => (
          <li key={title} className="relative grid gap-3 bg-[linear-gradient(90deg,#17346272,transparent_92%)] p-5 before:absolute before:top-7 before:-left-[1.6rem] before:size-2 before:rounded-full before:bg-tertiary before:shadow-[0_0_14px_#5eece3] sm:p-7 sm:before:top-9 sm:before:-left-[2.35rem] lg:grid-cols-[12rem_1fr]">
            <p className="text-sm font-semibold text-tertiary">{period}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
              <div className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-secondary sm:text-base">
                {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {technologies && <p className="mt-4 text-sm leading-relaxed text-tertiary">{technologies}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
