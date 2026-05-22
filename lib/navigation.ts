import type { NavItem } from "@/types/navigation";

export const NAV_ITEMS: NavItem[] = [
  { number: "01", label: "ACERCA DE MI", sectionId: "aboutme" },
  { number: "02", label: "PORTAFOLIO", sectionId: "portfolio" },
  { number: "03", label: "HABILIDADES", sectionId: "skills" },
  { number: "04", label: "IDIOMAS", sectionId: "languages" },
  { number: "05", label: "CONTACTO", sectionId: "contact" },
];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId);
