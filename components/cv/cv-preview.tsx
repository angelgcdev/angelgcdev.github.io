import { cvHeadings } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";
import { CvHeader } from "./cv-header";

const headingClass = "mb-2.5 text-base leading-tight font-bold text-[#10234c] sm:text-lg";

export function CvPreview({ cv }: { cv: Cv }) {
  return (
    <article
      aria-labelledby="cv-name"
      className="overflow-hidden rounded-xl border border-border bg-white text-sm leading-relaxed text-slate-700 shadow-xl"
    >
      <CvHeader cv={cv} />

      <div className="space-y-5 px-5 py-6 sm:space-y-6 sm:px-12 sm:py-8">
        <section
          aria-labelledby="cv-profile"
          className="rounded-r-md border-l-2 border-[#167e80] bg-[#f2f7fc] px-3.5 py-3 sm:px-4.5 sm:py-3.5"
        >
          <h2 id="cv-profile" className={headingClass}>{cvHeadings.profile}</h2>
          <p>{cv.profile}</p>
        </section>

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience" className={headingClass}>{cvHeadings.experience}</h2>
          <ol className="divide-y divide-slate-200">
            {cv.experience.map(({ role, organization, period, details }) => (
              <li key={`${organization}-${role}`} className="py-3.5 first:pt-0 last:pb-0">
                <div className="grid items-baseline gap-x-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <h3 className="text-base leading-tight font-semibold text-[#10234c]">{organization}</h3>
                  <p className="text-sm text-slate-600 sm:col-start-1">{role}</p>
                  <p className="mt-0.5 text-xs text-slate-600 sm:col-start-2 sm:row-start-1 sm:mt-0">{period}</p>
                </div>
                <ul className="mt-2 list-disc space-y-0.5 pl-4 marker:text-slate-500">
                  {details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education" className={headingClass}>{cvHeadings.education}</h2>
          <p className="font-semibold text-[#10234c]">{cv.education.program}</p>
          <p className="text-slate-600">{cv.education.institution} · {cv.education.status}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills" className={headingClass}>{cvHeadings.skills}</h2>
          <dl className="divide-y divide-slate-100">
            {[...cv.skills, { label: "Idiomas", value: cv.languages }].map(({ label, value }) => (
              <div key={label} className="grid gap-x-4 gap-y-0.5 py-1.5 first:pt-0 last:pb-0 sm:grid-cols-[11.5rem_minmax(0,1fr)]">
                <dt className="font-semibold text-[#10234c]">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
