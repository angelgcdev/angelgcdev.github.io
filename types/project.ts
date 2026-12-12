import type { LucideIcon } from "lucide-react";

export interface Project {
  title: string;
  description: string;
  technologies: readonly string[];
  company?: string;
  link?: string;
  image?: string;
  icon?: LucideIcon;
}
