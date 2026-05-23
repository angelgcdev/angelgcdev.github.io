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
      className="bg-background scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Habilidades
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <figure
              key={skill.name}
              className="flex flex-col items-center gap-4 p-8 bg-card/50 text-card-foreground border border-border/40 rounded-lg transition-all duration-500 hover:border-tertiary/30 hover:bg-card"
            >
              <div className="relative w-16 h-16">
                <Image
                  src={skill.image || "/placeholder.svg"}
                  alt={skill.name}
                  fill
                  className="object-contain filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </div>
               <figcaption className="text-foreground font-medium text-center text-label-md font-sans tracking-wide">
                 {skill.name}
               </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
