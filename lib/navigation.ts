import type { NavItem } from "@/types/navigation";

export const NAV_ITEMS: NavItem[] = [
  { number: "01", label: "ACERCA DE MI", sectionId: "aboutme" },
  { number: "02", label: "EXPERIENCIA", sectionId: "experience" },
  { number: "03", label: "PORTAFOLIO", sectionId: "portfolio" },
  { number: "04", label: "HABILIDADES", sectionId: "skills" },
  { number: "05", label: "IDIOMAS", sectionId: "languages" },
];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId);
