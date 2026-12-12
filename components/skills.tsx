import Image from "next/image";
import { Atom, Blocks, Database, Rocket } from "lucide-react";
import SectionTitle from "@/components/section-title";
import { cn } from "@/lib/utils";

const skills = [
  { name: "Laravel", icon: Blocks, featured: true },
  { name: "MySQL", icon: Database, featured: true },
  { name: "React", icon: Atom },
  { name: "Astro", icon: Rocket },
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
      <ul className="relative isolate grid grid-cols-2 gap-y-6 bg-[radial-gradient(ellipse_at_center,#14466a80,transparent_72%)] py-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-[4rem] before:-z-10 before:h-18 before:-rotate-2 before:rounded-[50%] before:border-t before:border-[#65c6f4]/45 min-[420px]:grid-cols-4 sm:before:top-[4.5rem] lg:grid-cols-6">
        {skills.map(({ name, image, icon: Icon, featured }) => (
          <li key={name} className="flex flex-col items-center gap-5 px-2 py-2 text-center">
            <div className={cn(
              "grid size-[4.25rem] place-items-center rounded-full border bg-[radial-gradient(circle_at_40%_30%,#23657b,#111b42_72%)] ring-4 shadow-[inset_0_0_16px_#5eece34a,0_0_24px_#5eece337] sm:size-20",
              featured ? "border-tertiary ring-tertiary/30" : "border-tertiary/65 ring-[#427ab1]/25",
            )}>
              {image && <Image src={image} alt="" width={32} height={32} className="size-8 object-contain" />}
              {Icon && <Icon aria-hidden="true" className="size-8 text-tertiary" />}
            </div>
            <span className={cn("text-sm", featured ? "font-semibold text-tertiary" : "font-medium")}>
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
