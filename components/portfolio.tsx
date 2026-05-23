import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

function normalizeTechTag(tech: string) {
  return tech.replace(/\s+/g, " ").trim();
}

function getProjectCtaLabel(link: string) {
  return link.includes("github.com") ? "Ver codigo" : "Ver proyecto";
}

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-background scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Portafolio
        </h2>
        <div className="space-y-8 lg:space-y-10">
          {projects.map((project) => {
            const techList = project.tech
              ? project.tech
                  .split(/[\n,]+/)
                  .map((t) => normalizeTechTag(t))
                  .filter((t) => t.length > 0)
              : [];
            const uniqueTechList = [...new Set(techList)];
            const visibleTech = uniqueTechList.slice(0, 4);
            const extraTech = uniqueTechList.length - visibleTech.length;

            return (
              <article key={project.number} className="mx-auto max-w-[500px]">
                <Card className="group overflow-hidden rounded-xl border-0 bg-surface-container p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-6">
                  <div className="grid gap-5 md:items-center md:gap-8">
                    <div className="relative order-1 aspect-[16/9] max-h-52 overflow-hidden rounded-lg border border-outline/20 bg-card group/img md:mx-auto md:w-[85%]">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={`Vista previa del proyecto ${project.title}`}
                        fill
                        className="object-cover transition-transform duration-500 lg:group-hover/img:scale-[1.02]"
                      />
                    </div>

                    <div className="order-2 space-y-4 md:space-y-5">
                      <p className="text-code text-xs font-mono uppercase tracking-wider text-secondary">
                        Proyecto #{project.number}
                        {project.empresa ? ` · ${project.empresa}` : ""}
                      </p>

                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-foreground tracking-tight transition-colors duration-300 md:text-2xl md:group-hover:text-tertiary">
                          {project.title}
                        </h3>
                        <p className="text-secondary text-sm leading-relaxed line-clamp-4 md:text-body-md md:line-clamp-5">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-1 md:flex md:items-center md:justify-between md:gap-4 md:space-y-0">
                        {visibleTech.length > 0 && (
                          <div className="flex flex-wrap gap-2 md:flex-1">
                            {visibleTech.map((tech) => (
                              <Badge
                                key={tech}
                                variant="secondary"
                                className="rounded-md border-none bg-tertiary/10 font-mono text-code text-tertiary hover:bg-tertiary/20"
                              >
                                {tech}
                              </Badge>
                            ))}
                            {extraTech > 0 && (
                              <Badge
                                variant="secondary"
                                className="rounded-md border-none bg-surface-container-high font-mono text-code text-secondary"
                              >
                                +{extraTech}
                              </Badge>
                            )}
                          </div>
                        )}

                        {project.link && (
                          <Button
                            asChild
                            variant="ghost"
                            className="h-auto w-full justify-center gap-1.5 rounded-md bg-transparent px-4 py-2 font-mono text-label-md text-primary transition-colors hover:bg-primary/10 md:w-auto md:justify-start"
                          >
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink size={16} />
                              {getProjectCtaLabel(project.link)}
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
