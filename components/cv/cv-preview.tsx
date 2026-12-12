import { cvHeadings } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";
import { CvHeader } from "./cv-header";

const headingClass = "mb-2 border-l-2 border-[#167e80] pl-2.5 text-base leading-tight font-bold text-[#10234c] sm:text-lg";

export function CvPreview({ cv }: { cv: Cv }) {
  return (
    <article
      aria-labelledby="cv-name"
      className="overflow-hidden rounded-xl border border-border bg-white text-sm leading-relaxed text-slate-700 shadow-xl"
    >
      <CvHeader cv={cv} />

      <div className="space-y-5 px-5 py-6 sm:space-y-6 sm:px-12 sm:py-8">
        <section aria-labelledby="cv-profile">
          <h2 id="cv-profile" className={headingClass}>{cvHeadings.profile}</h2>
          <p>{cv.profile}</p>
        </section>

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience" className={headingClass}>{cvHeadings.experience}</h2>
          <ol className="divide-y divide-slate-200">
            {cv.experience.map(({ role, organization, period, details }) => (
              <li key={`${organization}-${role}`} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-semibold text-slate-950">{role} · {organization}</h3>
                  <p className="text-xs text-slate-600">{period}</p>
                </div>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-5 marker:text-[#167e80]">
                  {details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education" className={headingClass}>{cvHeadings.education}</h2>
          <p className="font-semibold text-slate-950">{cv.education.program}</p>
          <p>{cv.education.institution} · {cv.education.status}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills" className={headingClass}>{cvHeadings.skills}</h2>
          <dl className="space-y-0.5">
            {[...cv.skills, { label: "Idiomas", value: cv.languages }].map(({ label, value }) => (
              <div key={label}>
                <dt className="inline font-semibold text-slate-950">{label} · </dt>
                <dd className="inline">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
