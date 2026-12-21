import ProjectCard from "@/components/project-card";
import SectionTitle from "@/components/section-title";
import { featuredProjects } from "@/lib/featured-projects";
import type { Project } from "@/types/project";

const previousProjects: readonly Project[] = [
  {
    title:
      "Social Media Droid – Automatización de interacciones en TikTok y Facebook",
    description:
      'Sistema desarrollado para automatizar interacciones en redes sociales y potenciar la visibilidad de publicaciones. Permite ejecutar acciones como comentar, dar "me gusta" o seguir usuarios de forma automática en TikTok y Facebook.',
    technologies: ["Backend: NestJS", "Socket.IO", "PostgreSQL", "Frontend: Next.js", "Aplicación móvil: Kotlin (Android) con Accessibility Service"],
    link: "https://bot-farm-frontend-deploy-render.vercel.app/login",
    image: "/proyects-images/proyecto1.png",
    company: "Importadora Miranda",
  },
  {
    title: "Francia Crochet",
    description:
      "Aplicación web fullstack desarrollada con Next.js para la exhibición y gestión de productos tejidos a mano (ropa para bebés y amigurumis). Incluye una landing page pública para clientes y un panel privado con autenticación que permite al administrador gestionar productos, los cuales se reflejan en tiempo real en el sitio público.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Auth", "Fullstack"],
    link: "https://francia-crochet.vercel.app/",
    image: "/proyects-images/francia-crochet.webp",
  },
  {
    title: "Automatización de publicaciones en Facebook",
    description:
      "Este proyecto es un prototipo de automatización de publicaciones en grupos de facebook, es un prototipo realizado con:",
    technologies: ["Backend: Node JS", "Express", "Playwright", "y PostgreSQL", "Frontend: HTML", "CSS", "JavasScript"],
    link: "https://github.com/angelgcdev/Automatizacion_posts_facebook_V2",
    image: "/proyects-images/proyect-fac.png",
  },
  {
    title: "TO DO (Lista de tareas)",
    description:
      "Este proyecto esta realizado con React JS como parte de un curso de introducción a esta libreria. Se trata de una lista de tareas que permite añadir nuevas tareas, marcarlas como completadas, eliminarlas y buscarlas de manera sencilla.",
    technologies: ["HTML", "CSS", "JavaScript", "React JS"],
    link: "https://angelgcdev.github.io/curso-react-intro-platzi/",
    image: "/proyects-images/TODO-reactjs.png",
  },
];

export default function Portfolio() {
  return <ProjectSection id="portfolio" title="Proyectos" projects={featuredProjects} />;
}

export function PreviousProjects() {
  return <ProjectSection id="previous-projects" title="Proyectos anteriores" projects={previousProjects} />;
}

function ProjectSection({ id, title, projects }: { id: string; title: string; projects: readonly Project[] }) {
  return (
    <section id={id}>
      <SectionTitle>{title}</SectionTitle>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            featured={id === "portfolio" && index === 0}
          />
        ))}
      </div>
    </section>
  );
}
