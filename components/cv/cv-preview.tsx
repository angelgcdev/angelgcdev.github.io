import { cvHeadings } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";
import pixels from "@/components/pixel-details.module.css";
import { CvHeader } from "./cv-header";

function CvHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl print:mb-2 print:text-lg">
      <span aria-hidden="true" className={pixels.mark} />
      {children}
    </h2>
  );
}

export function CvPreview({ cv }: { cv: Cv }) {
  return (
    <article
      aria-labelledby="cv-name"
      className="text-secondary leading-relaxed"
    >
      <CvHeader cv={cv} />

      <div className="space-y-10 py-8 sm:space-y-12 sm:py-10 print:space-y-4 print:py-3">
        <section
          aria-labelledby="cv-profile"
          className="bg-card px-5 py-6 sm:px-8 print:p-0"
        >
          <CvHeading id="cv-profile">{cvHeadings.profile}</CvHeading>
          <p>{cv.profile}</p>
        </section>

        <section aria-labelledby="cv-experience">
          <CvHeading id="cv-experience">{cvHeadings.experience}</CvHeading>
          <ol className="space-y-3">
            {cv.experience.map(({ role, organization, period, details }) => (
              <li key={`${organization}-${role}`} className="bg-card/75 px-5 py-6 sm:px-8 print:p-0">
                <div className="grid items-baseline gap-x-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <h3 className="text-lg leading-tight font-semibold text-foreground">{organization}</h3>
                  <p className="mt-1 text-sm text-tertiary sm:col-start-1">{role}</p>
                  <p className="mt-0.5 text-sm text-secondary sm:col-start-2 sm:row-start-1 sm:mt-0">{period}</p>
                </div>
                <ul className="mt-3 list-[square] space-y-2 pl-5 marker:text-tertiary print:space-y-0">
                  {details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cv-education">
          <CvHeading id="cv-education">{cvHeadings.education}</CvHeading>
          <p className="font-semibold text-foreground">{cv.education.program}</p>
          <p className="mt-1 text-secondary">{cv.education.institution} · {cv.education.status}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <CvHeading id="cv-skills">{cvHeadings.skills}</CvHeading>
          <dl className="divide-y divide-white/5 bg-card/75">
            {[...cv.skills, { label: "Idiomas", value: cv.languages }].map(({ label, value }) => (
              <div key={label} className="grid gap-x-5 gap-y-1 px-5 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:px-8 print:px-0 print:py-1">
                <dt className="font-semibold text-tertiary">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
