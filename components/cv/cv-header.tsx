import Image from "next/image";
import { cvContactIcons, cvPortfolio, cvPortraitPath } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";

export function CvHeader({ cv }: { cv: Cv }) {
  return (
    <header className="grid items-center gap-5 px-5 py-7 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-7 sm:px-8 sm:py-9 lg:grid-cols-[10rem_minmax(0,1fr)_12rem]">
      <div className="relative mx-auto w-32 self-center sm:w-full">
        <Image
          src={cvPortraitPath}
          alt={`Retrato de ${cv.name}`}
          width={425}
          height={531}
          unoptimized
          className="w-full [mask-image:linear-gradient(black_76%,transparent)]"
        />
      </div>
      <div className="w-full min-w-0">
        <h1 id="cv-name" className="text-[1.85rem] leading-tight font-bold tracking-[-0.04em] text-balance text-foreground lg:text-4xl">
          {cv.name}
        </h1>
        <p className="mt-2 text-sm font-semibold text-balance text-tertiary sm:text-base">{cv.title}</p>
        <address className="mt-2.5 text-sm text-secondary not-italic">
          <p>{cv.location}</p>
          <ul aria-label="Contacto y enlaces" className="mt-3 grid gap-x-4 gap-y-1 min-[500px]:grid-cols-2 sm:grid-cols-1 md:grid-cols-2">
            {cv.contact.map(({ href, label, service }) => {
              const icon = service ? cvContactIcons[service] : undefined;
              return (
                <li key={href} className="min-w-0">
                  <a
                    href={href}
                    className="flex min-h-7 w-fit items-center gap-2 text-sm [overflow-wrap:anywhere] hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
                  >
                    {icon && (
                      <>
                        <Image src={icon.src} alt="" width={20} height={20} unoptimized className="shrink-0" />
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
        className="flex max-w-full flex-col items-start gap-2 text-secondary hover:text-tertiary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary min-[365px]:flex-row min-[365px]:items-center min-[365px]:gap-3 sm:col-start-2 lg:col-start-3 lg:w-full lg:flex-col lg:gap-1.5 lg:text-center"
      >
        <Image src={cvPortfolio.qrSrc} alt="" width={96} height={96} unoptimized className="shrink-0" />
        <span className="min-w-0 lg:w-full">
          <span className="block text-xs font-semibold text-foreground">{cvPortfolio.label}</span>
          <span className="block text-xs [overflow-wrap:anywhere] underline underline-offset-2">
            {new URL(cvPortfolio.href).hostname}
          </span>
        </span>
      </a>
    </header>
  );
}
