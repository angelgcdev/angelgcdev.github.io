import SectionTitle from "@/components/section-title";

const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Nivel A2" },
];

export default function Languages() {
  return (
    <section id="languages" className="scroll-mt-28">
      <SectionTitle>Idiomas</SectionTitle>
      <dl className="grid gap-4 sm:grid-cols-2">
        {languages.map(({ name, level }) => (
          <div key={name} className="flex flex-wrap items-center justify-between gap-4 bg-[linear-gradient(105deg,#17346280,transparent_95%)] p-4 sm:p-6">
            <dt className="text-headline-md font-semibold tracking-tight">{name}</dt>
            <dd className="flex min-h-8 items-center bg-tertiary/8 px-4 text-tertiary">{level}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
