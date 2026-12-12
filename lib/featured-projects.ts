import { Boxes, ClipboardList, LayoutTemplate, ShoppingBag, Truck } from "lucide-react";
import type { Project } from "@/types/project";

export const featuredProjects: readonly Project[] = [
  {
    title: "Sistema de ventas e inventario de Importadora Miranda",
    description:
      "Implementé la reserva de stock para ventas pendientes de recojo y su cancelación automática al vencer. Desarrollé consultas de existencias por sucursal y almacén, diagnósticos de inventario con reportes PDF y mejoras en las APIs de ventas y productos.",
    technologies: ["PHP", "Laravel 11", "APIs REST", "Git y GitHub"],
    icon: Boxes,
  },
  {
    title: "Shop de Importadora Miranda",
    description: "Colaboré en el desarrollo del sitio de la tienda con Astro y Tailwind CSS.",
    technologies: ["Astro", "Tailwind CSS"],
    icon: ShoppingBag,
  },
  {
    title: "El Carguero",
    description:
      "Desarrollé una integración para el sistema de Importadora Miranda que verifica el stock, actualiza precios y da seguimiento a pedidos mediante un webhook.",
    technologies: ["PHP", "Laravel", "APIs REST", "Webhooks"],
    icon: Truck,
  },
  {
    title: "ERP de Importadora Miranda",
    description:
      "Trabajé en el módulo de solicitudes de trabajo, mejoré la evaluación de CV y desarrollé un calendario de notas.",
    technologies: ["PHP", "Laravel", "React"],
    icon: ClipboardList,
  },
  {
    title: "Shop Free",
    description:
      "Desarrollé opciones para personalizar catálogos y cargar imágenes, y mejoré las plantillas de la tienda.",
    technologies: ["PHP", "Laravel", "React"],
    icon: LayoutTemplate,
  },
];
