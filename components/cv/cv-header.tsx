import Image from "next/image";
import { cvContactIcons, cvPortfolio, cvPortraitPath } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";

export function CvHeader({ cv }: { cv: Cv }) {
  return (
    <header className="grid justify-items-start gap-4 border-b-3 border-tertiary bg-card px-5 py-6 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center sm:gap-5 sm:px-8 sm:py-7 lg:grid-cols-[6rem_minmax(0,1fr)_10.25rem]">
      <div className="relative size-20 overflow-hidden rounded-full border border-tertiary bg-border sm:size-24">
        <Image
          src={cvPortraitPath}
          alt={`Retrato de ${cv.name}`}
          width={425}
          height={531}
          unoptimized
          className="absolute top-0 left-[-42.5%] w-[185%] max-w-none"
        />
      </div>
      <div className="w-full min-w-0">
        <h1 id="cv-name" className="text-[1.7rem] leading-tight font-bold tracking-tight text-foreground sm:text-[1.9rem]">
          {cv.name}
        </h1>
        <p className="mt-1 text-sm font-semibold text-tertiary sm:text-base">{cv.title}</p>
        <address className="mt-2.5 text-sm text-secondary not-italic">
          <p>{cv.location}</p>
          <ul aria-label="Contacto y enlaces" className="mt-2 grid grid-cols-1 gap-x-3 gap-y-1.5 min-[460px]:grid-cols-2 sm:w-fit">
            {cv.contact.map(({ href, label, service }) => {
              const icon = service ? cvContactIcons[service] : undefined;
              return (
                <li key={href} className="min-w-0">
                  <a
                    href={href}
                    className="flex min-h-7 w-fit items-center gap-1.5 rounded-sm text-xs [overflow-wrap:anywhere] hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
                  >
                    {icon && (
                      <>
                        <Image src={icon.src} alt="" width={20} height={20} unoptimized className="shrink-0 rounded-sm" />
                        <span className="sr-only">{icon.name} </span>
                      </>
                    )}
                    <span className="underline underline-offset-3">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </address>
      </div>
      <a
        href={cvPortfolio.href}
        className="flex max-w-full flex-col items-start gap-2 rounded-sm text-secondary hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary min-[365px]:flex-row min-[365px]:items-center min-[365px]:gap-3 sm:col-start-2 lg:col-start-auto lg:w-full lg:flex-col lg:gap-1.5 lg:text-center"
      >
        <Image src={cvPortfolio.qrSrc} alt="" width={96} height={96} unoptimized className="shrink-0" />
        <span className="min-w-0 lg:w-full">
          <span className="block text-xs font-semibold text-foreground">{cvPortfolio.label}</span>
          <span className="block text-[0.64rem] [overflow-wrap:anywhere] underline underline-offset-2">
            {new URL(cvPortfolio.href).hostname}
          </span>
        </span>
      </a>
    </header>
  );
}
