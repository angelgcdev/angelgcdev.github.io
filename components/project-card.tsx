import pixels from "./pixel-details.module.css";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import ProjectGallery from "@/components/project-gallery";
import ProjectImagePreview from "@/components/project-image-preview";
import type { Project } from "@/types/project";

export default function ProjectCard({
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
}) {
  return (
    <article
      data-reveal="up"
      className="flex min-w-0 flex-col bg-card transition-colors duration-200 hover:bg-[#233147] focus-within:bg-[#233147]"
    >
      <div className="relative isolate aspect-[5/4]">
        <div className="absolute inset-4 overflow-hidden bg-background sm:inset-6">
          {screenshots ? (
            <ProjectGallery screenshots={screenshots} />
          ) : image ? (
            <ProjectImagePreview src={image} alt={`Captura de ${title}`} />
          ) : (
            <div className="grid h-full place-items-center bg-muted">
              <Image src="/images/github.svg" alt="" width={72} height={72} />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col items-start px-4 pb-4 sm:px-6 sm:pb-6">
        {company && (
          <p className="mb-2 font-semibold tracking-wide text-tertiary">
            {company}
          </p>
        )}
        <h3 className="text-headline-md font-semibold tracking-tight">
          {title}
        </h3>
        {notes && (
          <ul
            aria-label="Estado y acceso"
            className="mt-4 flex flex-wrap gap-2"
          >
            {notes.map((note) => (
              <li
                key={note}
                className="flex min-h-8 items-center bg-muted/70 px-2 font-medium text-secondary text-sm"
              >
                {note}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-secondary">{description}</p>
        <ul aria-label="Tecnologías" className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li
              key={technology}
              className="flex min-h-8 items-center bg-tertiary/8 px-2 text-tertiary"
            >
              {technology}
            </li>
          ))}
        </ul>
        {contribution && (
          <details className="group/contribution mt-6 w-full bg-background/60">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 font-semibold text-tertiary hover:bg-tertiary/10 focus-visible:outline-2 focus-visible:outline-tertiary [&::-webkit-details-marker]:hidden">
              Ver mi aporte <span className="sr-only">en {title}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="group-open/contribution:rotate-180"
              />
            </summary>
            <dl className="space-y-4 px-4 pt-2 pb-4">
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
              className={`${pixels.action} inline-flex min-h-12 items-center gap-2 bg-tertiary/10 px-4 font-semibold text-tertiary transition-colors hover:bg-tertiary/20`}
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
