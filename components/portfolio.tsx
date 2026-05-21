import Image from "next/image";
import { ExternalLink } from "lucide-react";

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
    image:
      "https://res.cloudinary.com/dngkwtctt/image/upload/v1769115924/francia-crocket-web_1_oscgdi.png",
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
    <section
      id="portfolio"
      className="bg-background min-h-screen scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-foreground font-sans tracking-tighter">
          Portafolio
        </h2>

        <div className="space-y-24">
          {projects.map((project, index) => {
            // Split tech string by comma or newline to render individual chips
            const techList = project.tech
              ? project.tech
                  .split(/[\n,]+/)
                  .map((t) => t.trim())
                  .filter((t) => t.length > 0)
              : [];

            return (
              <article
                key={project.number}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:grid-flow-dense" : ""
                }`}
              >
                <div
                  className={`space-y-4 ${
                    index % 2 === 1 ? "md:col-start-2" : ""
                  }`}
                >
                  <h3 className="text-tertiary font-mono text-xs uppercase tracking-wider">
                    PROYECTO 0{project.number}
                  </h3>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground font-sans tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>
                  
                  {techList.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-tertiary bg-tertiary/10 px-2 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col gap-2">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-tertiary hover:text-foreground transition-colors font-mono text-sm tracking-wide"
                      >
                        <ExternalLink size={16} />
                        {project.link.includes("github.com")
                          ? "GitHub"
                          : "Visitar sitio"}
                      </a>
                    )}
                    {project.empresa && (
                      <p className="text-xs text-muted-foreground font-mono">
                        Empresa: {project.empresa}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`${
                    index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""
                  }`}
                >
                  <div className="relative aspect-video rounded overflow-hidden border border-border/40 bg-card hover:border-tertiary/30 transition-all duration-300 hover:scale-[1.02]">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={`Vista previa del proyecto ${project.title}`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
