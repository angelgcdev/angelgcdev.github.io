import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
        <div className="space-y-24">
          {projects.map((project, index) => {
            const techList = project.tech
              ? project.tech
                  .split(/[\n,]+/)
                  .map((t) => t.trim())
                  .filter((t) => t.length > 0)
              : [];

            return (
              <article key={project.number}>
                <Card className="group border-none bg-surface-container shadow-none rounded-md transition-all duration-300 hover:-translate-y-1 hover:bg-surface-container-high overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-8 p-6 items-center">
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-headline-md font-bold text-foreground font-sans tracking-tight transition-colors duration-300 group-hover:text-tertiary">
                          {project.title}
                        </h3>
                        <p className="text-secondary leading-[1.6] text-body-md max-w-xl">
                          {project.description}
                        </p>
                      </div>
                      
                      {techList.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {techList.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="font-mono text-code text-tertiary bg-tertiary/10 hover:bg-tertiary/20 border-none rounded-md"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex flex-col items-start gap-4 pt-2">
                        {project.link && (
                          <Button
                            asChild
                            variant="outline"
                            className="inline-flex items-center gap-1.5 border-primary text-primary bg-transparent hover:bg-primary/10 transition-colors font-mono text-label-md rounded-md h-auto py-2 px-4"
                          >
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink size={16} />
                              {project.link.includes("github.com")
                                ? "GitHub"
                                : "Visitar sitio"}
                            </a>
                          </Button>
                        )}
                        {project.empresa && (
                          <p className="text-code text-secondary font-mono text-sm">
                            Empresa: {project.empresa}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="relative aspect-video rounded-md overflow-hidden bg-card group/img">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={`Vista previa del proyecto ${project.title}`}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover/img:scale-105"
                      />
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
