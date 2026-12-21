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
          <div data-reveal="up" key={name} className="flex flex-wrap items-center justify-between gap-4 bg-card p-4 sm:p-6">
            <dt className="text-xl font-semibold tracking-tight">{name}</dt>
            <dd className="flex min-h-8 items-center font-medium text-tertiary">{level}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
