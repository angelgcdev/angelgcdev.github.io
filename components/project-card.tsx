import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types/project";

export default function ProjectCard({
  project: { title, description, technologies, company, link, image, icon: Icon },
}: { project: Project }) {
  return (
    <article className="group relative flex min-w-0 flex-col bg-[linear-gradient(180deg,#17305b66,transparent_82%)] lg:[&:nth-child(3n+2)]:-translate-y-8 lg:[&:nth-child(3n+2)]:bg-[linear-gradient(170deg,#235283,#19375f99_48%,transparent_100%)]">
      <div className="relative isolate aspect-[5/4] bg-[radial-gradient(ellipse_at_center,#187f9c69,transparent_70%)] before:absolute before:inset-[15%] before:-rotate-12 before:rounded-[50%] before:border before:border-tertiary/20">
        <div className="absolute inset-x-[9%] inset-y-[16%] overflow-hidden rounded-sm bg-[#0a1938] shadow-[0_8px_36px_#050d2999] group-hover:shadow-[0_0_26px_#5eece34d,0_8px_36px_#050d2999] group-has-[:focus-visible]:shadow-[0_0_26px_#5eece34d,0_8px_36px_#050d2999] motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:group-hover:-translate-y-1 motion-safe:group-has-[:focus-visible]:-translate-y-1">
          {image && (
            <Image
              src={image}
              alt={`Captura de ${title}`}
              fill
              sizes="(max-width: 639px) 85vw, (max-width: 1023px) 42vw, 325px"
              className="object-contain"
            />
          )}
          {Icon && (
            <div aria-hidden="true" className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_center,#22647a,#0a1938_72%)] text-tertiary">
              <Icon className="size-16" strokeWidth={1.25} />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col items-start p-5 sm:p-6 lg:p-7">
        {company && <p className="mb-2 text-xs font-semibold tracking-wider text-tertiary uppercase">{company}</p>}
        <h3 className="text-xl leading-snug font-semibold tracking-tight">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-secondary">{description}</p>
        <ul aria-label="Tecnologías" className="mt-5 flex flex-wrap gap-2 pb-6">
          {technologies.map((technology) => (
            <li key={technology} className="bg-tertiary/8 px-2 py-1 text-xs text-tertiary">{technology}</li>
          ))}
        </ul>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 border border-tertiary/45 px-3 text-sm font-semibold transition-colors hover:border-tertiary hover:bg-tertiary/10 hover:text-tertiary">
            {link.includes("github.com") ? "Ver código" : "Ver proyecto"}
            <span className="sr-only"> de {title}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
