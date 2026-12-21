import Image from "next/image";
import { Atom } from "lucide-react";
import SectionTitle from "@/components/section-title";
import { cn } from "@/lib/utils";
import styles from "./skills.module.css";

const skills = [
  { name: "Laravel", image: "/images/laravel-skill.png", imageClass: "size-10", featured: true },
  { name: "MySQL", image: "/images/mysql-skill.png", imageClass: "h-8 w-10 sm:h-9 sm:w-12 bg-slate-50 object-cover", featured: true },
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
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {skills.map(({ name, image, imageClass, icon: Icon, featured }) => (
          <li
            data-reveal="skill"
            key={name}
            className={cn(styles.cell, "relative flex min-h-20 items-center gap-2 max-[360px]:flex-col max-[360px]:justify-center max-[360px]:py-3 px-2 text-sm sm:min-h-24 sm:gap-4 sm:px-5 sm:text-base", featured && styles.featured)}
          >
            {featured && <span className="sr-only">Tecnología principal: </span>}
            <div className={cn(styles.icon, "grid size-10 shrink-0 sm:size-12 place-items-center")}>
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
