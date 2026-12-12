import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "@/components/section-title";

const projects = [
  {
    number: 1,
    title:
      "Social Media Droid – Automatización de interacciones en TikTok y Facebook",
    description:
      'Sistema desarrollado para automatizar interacciones en redes sociales y potenciar la visibilidad de publicaciones. Permite ejecutar acciones como comentar, dar "me gusta" o seguir usuarios de forma automática en TikTok y Facebook.',
    tech: "Backend: NestJS, Socket.IO, PostgreSQL\n\nFrontend: Next.js\n\nAplicación móvil: Kotlin (Android) con Accessibility Service",
    link: "https://bot-farm-frontend-deploy-render.vercel.app/login",
    image: "/proyects-images/proyecto1.png",
    empresa: "Importadora Miranda",
  },
  {
    number: 2,
    title: "Francia Crochet",
    description:
      "Aplicación web fullstack desarrollada con Next.js para la exhibición y gestión de productos tejidos a mano (ropa para bebés y amigurumis). Incluye una landing page pública para clientes y un panel privado con autenticación que permite al administrador gestionar productos, los cuales se reflejan en tiempo real en el sitio público.",
    tech: "Next.js, React, Tailwind CSS, Auth, Fullstack",
    link: "https://francia-crochet.vercel.app/",
    image: "/proyects-images/francia-crochet.webp",
  },
  {
    number: 3,
    title: "Automatización de publicaciones en Facebook",
    description:
      "Este proyecto es un prototipo de automatización de publicaciones en grupos de facebook, es un prototipo realizado con:",
    tech: "Backend: Node JS, Express, Playwright, y PostgreSQL\n\nFrontend: HTML, CSS, JavasScript",
    link: "https://github.com/angelgcdev/Automatizacion_posts_facebook_V2",
    image: "/proyects-images/proyect-fac.png",
  },
  {
    number: 4,
    title: "TO DO (Lista de tareas)",
    description:
      "Este proyecto esta realizado con React JS como parte de un curso de introducción a esta libreria. Se trata de una lista de tareas que permite añadir nuevas tareas, marcarlas como completadas, eliminarlas y buscarlas de manera sencilla.",
    tech: "HTML, CSS, JavaScript, React JS",
    link: "https://angelgcdev.github.io/curso-react-intro-platzi/",
    image: "/proyects-images/TODO-reactjs.png",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative isolate scroll-mt-28 before:pointer-events-none before:absolute before:inset-x-[-12%] before:inset-y-[-4rem] before:-z-10 before:bg-[radial-gradient(ellipse_at_76%_27%,#15528350,transparent_47%),radial-gradient(ellipse_at_22%_70%,#112d6150,transparent_52%)] before:[mask-image:linear-gradient(transparent,black_16%,black_82%,transparent)]">
      <SectionTitle>Proyectos</SectionTitle>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 sm:pt-6 lg:grid-cols-3 lg:gap-x-2 lg:gap-y-12">
        {projects.map((project) => {
          const technologies = [...new Set(project.tech.split(/[\n,]+/).map((tech) => tech.trim()).filter(Boolean))];

          return (
            <article key={project.number} className="group relative flex min-w-0 flex-col bg-[linear-gradient(180deg,#17305b66,transparent_82%)] lg:nth-2:-translate-y-8 lg:nth-2:bg-[linear-gradient(170deg,#235283,#19375f99_48%,transparent_100%)] lg:last:col-span-3 lg:last:mx-auto lg:last:grid lg:last:w-full lg:last:max-w-3xl lg:last:grid-cols-[0.9fr_1.1fr]">
              <div className="relative isolate aspect-[5/4] bg-[radial-gradient(ellipse_at_center,#187f9c69,transparent_70%)] before:absolute before:inset-[15%] before:-rotate-12 before:rounded-[50%] before:border before:border-tertiary/20 lg:group-last:aspect-auto lg:group-last:min-h-56">
                <div className="absolute inset-x-[9%] inset-y-[16%] overflow-hidden rounded-sm bg-[#0a1938] shadow-[0_8px_36px_#050d2999] group-hover:shadow-[0_0_26px_#5eece34d,0_8px_36px_#050d2999] group-has-[:focus-visible]:shadow-[0_0_26px_#5eece34d,0_8px_36px_#050d2999] motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:group-hover:-translate-y-1 motion-safe:group-has-[:focus-visible]:-translate-y-1">
                  <Image
                    src={project.image}
                    alt={`Captura de ${project.title}`}
                    fill
                    sizes="(max-width: 639px) 85vw, (max-width: 1023px) 42vw, 325px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col items-start p-5 sm:p-6 lg:p-7">
                {project.empresa && (
                  <p className="mb-2 text-xs font-semibold tracking-wider text-tertiary uppercase">{project.empresa}</p>
                )}
                <h3 className="text-xl leading-snug font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{project.description}</p>
                <ul aria-label="Tecnologías" className="mt-5 flex flex-wrap gap-2 pb-6">
                  {technologies.map((technology) => (
                    <li key={technology} className="bg-tertiary/8 px-2 py-1 text-xs text-tertiary">{technology}</li>
                  ))}
                </ul>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 border border-tertiary/45 px-3 text-sm font-semibold transition-colors hover:border-tertiary hover:bg-tertiary/10 hover:text-tertiary">
                  {project.link.includes("github.com") ? "Ver código" : "Ver proyecto"}
                  <span className="sr-only"> de {project.title}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
