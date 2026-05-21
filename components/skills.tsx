import Image from "next/image";

const skills = [
  { name: "HTML", image: "/images/html5.png" },
  { name: "CSS3", image: "/images/css3.png" },
  { name: "JavaScript", image: "/images/javascript.png" },
  { name: "Next.js", image: "/images/nextjs.jpeg" },
  { name: "NestJS", image: "/images/nestjs.png" },
  { name: "GitHub", image: "/images/github-skill.png" },
  { name: "Node JS", image: "/images/node.png" },
  { name: "PostgreSQL", image: "/images/postgresql.png" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-background min-h-screen scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-foreground font-sans tracking-tighter">
          Mis Habilidades
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <figure
              key={skill.name}
              className="flex flex-col items-center gap-4 p-6 bg-card text-card-foreground border border-border/40 rounded transition-all duration-300 hover:bg-accent/50 hover:border-tertiary/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-tertiary/5"
            >
              <div className="relative w-16 h-16">
                <Image
                  src={skill.image || "/placeholder.svg"}
                  alt={skill.name}
                  fill
                  className="object-contain filter grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-300"
                />
              </div>
              <figcaption className="text-foreground font-semibold text-center text-sm font-sans tracking-wide">
                {skill.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
