import Image from "next/image";
import { Atom } from "lucide-react";
import SectionTitle from "@/components/section-title";
import { cn } from "@/lib/utils";

const skills = [
  { name: "Laravel", image: "/images/laravel-skill.png", imageClass: "size-10", featured: true },
  { name: "MySQL", image: "/images/mysql-skill.png", imageClass: "h-9 w-12 rounded-sm bg-slate-50 object-cover", featured: true },
  { name: "React", icon: Atom },
  { name: "Astro", image: "/images/astro-skill.png", imageClass: "invert" },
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
    <section id="skills" className="scroll-mt-28">
      <SectionTitle>Habilidades</SectionTitle>
      <ul className="grid grid-cols-2 gap-y-8 py-6 min-[420px]:grid-cols-4 lg:grid-cols-6">
        {skills.map(({ name, image, imageClass, icon: Icon, featured }) => (
          <li key={name} className="flex flex-col items-center gap-4 p-2 text-center">
            <div className="grid size-[4.25rem] place-items-center rounded-xl border bg-card sm:size-20">
              {image && <Image src={image} alt="" width={48} height={48} className={cn("size-8 object-contain", imageClass)} />}
              {Icon && <Icon aria-hidden="true" className="size-8 text-tertiary" />}
            </div>
            <span className={featured ? "font-semibold text-tertiary" : "font-medium"}>
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
