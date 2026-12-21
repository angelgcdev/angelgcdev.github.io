import pixels from "./pixel-details.module.css";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import ProjectGallery from "@/components/project-gallery";
import ProjectImagePreview from "@/components/project-image-preview";
import type { Project } from "@/types/project";

export default function ProjectCard({
  featured = false,
  project: {
    title,
    description,
    technologies,
    company,
    link,
    linkLabel,
    image,
    screenshots,
    notes,
    contribution,
  },
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      data-reveal="up"
      className={cn(
        "flex min-w-0 flex-col gap-5 bg-card p-5 sm:gap-6 sm:p-6",
        featured && "md:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-8 lg:p-8",
      )}
    >
      {(image || screenshots) && (
        <div className={cn(
          "relative isolate w-full overflow-hidden bg-background aspect-[16/10]",
          featured && "aspect-video",
        )}>
          {screenshots ? (
            <ProjectGallery screenshots={screenshots} />
          ) : image && (
            <ProjectImagePreview src={image} alt={`Captura de ${title}`} />
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col items-start">
        {company && (
          <p className="mb-2 font-semibold tracking-wide text-tertiary">
            {company}
          </p>
        )}
        <h3 className={cn("text-xl font-semibold tracking-tight sm:text-headline-md", featured && "sm:text-3xl lg:text-[2rem]/[1.15]")}>
          {title}
        </h3>
        {notes && (
          <ul
            aria-label="Estado y acceso"
            className="mt-3 flex flex-wrap gap-x-4 gap-y-1"
          >
            {notes.map((note) => (
              <li
                key={note}
                className="flex items-center gap-2 text-sm text-secondary before:size-1 before:shrink-0 before:bg-secondary/60"
              >
                {note}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 leading-relaxed text-secondary">{description}</p>
        <ul aria-label="Tecnologías" className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li
              key={technology}
              className="flex min-h-7 items-center bg-white/5 px-2 py-1 text-sm text-foreground/90"
            >
              {technology}
            </li>
          ))}
        </ul>
        {contribution && (
          <details className="group/contribution mt-6 w-full bg-background/50">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-2 font-semibold text-tertiary hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-tertiary [&::-webkit-details-marker]:hidden">
              Ver mi aporte <span className="sr-only">en {title}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="group-open/contribution:rotate-180"
              />
            </summary>
            <dl className="space-y-4 px-2 pt-2 pb-4 leading-relaxed">
              <div>
                <dt className="font-semibold">Problema</dt>
                <dd className="text-secondary">{contribution.challenge}</dd>
              </div>
              <div>
                <dt className="font-semibold">Qué hice</dt>
                <dd className="text-secondary">{contribution.work}</dd>
              </div>
              <div>
                <dt className="font-semibold">Resultado</dt>
                <dd className="text-secondary">{contribution.outcome}</dd>
              </div>
            </dl>
          </details>
        )}
        {link && (
          <div className="mt-auto pt-6">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pixels.action} inline-flex min-h-12 items-center gap-2 bg-tertiary/10 px-4 font-medium text-tertiary transition-colors hover:bg-tertiary/20`}
            >
              {linkLabel ??
                (link.includes("github.com") ? "Ver código" : "Visitar")}
              <span className="sr-only"> de {title}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
