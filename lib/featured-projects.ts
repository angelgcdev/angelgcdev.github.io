import type { Project } from "@/types/project";

export const featuredProjects: readonly Project[] = [
  {
    title: "Shop de Importadora Miranda",
    description: "Colaboré en el desarrollo del sitio de la tienda con Astro y Tailwind CSS.",
    technologies: ["Astro", "Tailwind CSS"],
    image: "/proyects-images/miranda-shop.webp",
    link: "https://shop.importadoramiranda.com/",
    notes: ["Proyecto privado"],
  },
  {
    title: "Sistema de ventas e inventario de Importadora Miranda",
    description:
      "Desarrollé la reserva de stock para ventas pendientes de recojo, consultas por sucursal y almacén, y diagnósticos de inventario con reportes PDF.",
    technologies: ["PHP", "Laravel 11", "APIs REST", "Git y GitHub"],
    image: "/proyects-images/miranda-ventas-inventario.webp",
    link: "https://www.importadoramiranda.com/login",
    linkLabel: "Ver pantalla de acceso",
    notes: ["Acceso exclusivo para personal de la empresa", "Código privado"],
    contribution: {
      challenge: "Las ventas pendientes de recojo debían apartar mercancía para evitar que se ofreciera de nuevo.",
      work: "En Laravel separé el stock físico, reservado y disponible. Implementé la cancelación automática de ventas vencidas y trabajé en las APIs de ventas y productos.",
      outcome: "El sistema distingue las unidades que pueden venderse de las ya reservadas y libera la reserva cuando vence una venta pendiente.",
    },
  },
  {
    title: "El Carguero",
    description:
      "Desarrollé una integración para el sistema de Importadora Miranda que verifica el stock, actualiza precios y da seguimiento a pedidos mediante un webhook.",
    technologies: ["PHP", "Laravel", "APIs REST", "Webhooks"],
    notes: ["Proyecto privado", "Próximamente en producción"],
    contribution: {
      challenge: "La tienda mayorista necesitaba consultar el inventario de Importadora Miranda y dar seguimiento a los pedidos.",
      work: "Desarrollé endpoints en Laravel para consultar existencias y precios, verificar stock al finalizar la compra y comunicar cambios de estado mediante un webhook.",
      outcome: "La integración permite consultar disponibilidad antes de confirmar un pedido y recibir actualizaciones para su seguimiento.",
    },
    screenshots: [
      { src: "/proyects-images/el-carguero-tienda.webp", alt: "Tienda mayorista y carrito de El Carguero" },
      { src: "/proyects-images/el-carguero-acceso.webp", alt: "Inicio de sesión del panel de administración de El Carguero" },
      { src: "/proyects-images/el-carguero-catalogo.webp", alt: "Gestión de catálogo y stock en El Carguero" },
      { src: "/proyects-images/el-carguero-pago.webp", alt: "Pantalla de pago con QR y resumen de compra de El Carguero" },
    ],
  },
  {
    title: "ERP de Importadora Miranda",
    description:
      "Colaboré con el equipo de desarrollo en el módulo de solicitudes de trabajo, la evaluación de CV y el calendario de notas.",
    technologies: ["PHP", "Laravel", "React"],
    notes: ["En desarrollo", "Proyecto privado"],
  },
  {
    title: "Shop Free",
    description:
      "Desarrollé opciones para personalizar catálogos y cargar imágenes, y mejoré las plantillas de la tienda.",
    technologies: ["PHP", "Laravel", "React"],
    notes: ["SaaS en desarrollo"],
  },
];
