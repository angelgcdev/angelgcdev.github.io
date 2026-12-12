import type { NavItem } from "@/types/navigation";

export const NAV_ITEMS: NavItem[] = [
  { number: "01", label: "Proyectos", sectionId: "portfolio" },
  { number: "02", label: "Experiencia", sectionId: "experience" },
  { number: "03", label: "Sobre mí", sectionId: "aboutme" },
  { number: "04", label: "Habilidades", sectionId: "skills" },
  { number: "05", label: "Idiomas", sectionId: "languages" },
  { number: "06", label: "Contacto", sectionId: "contact" },
];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId);

export const CV_DOWNLOAD_PATH = "/documentos/CV-ANGELGCDEV.pdf";
