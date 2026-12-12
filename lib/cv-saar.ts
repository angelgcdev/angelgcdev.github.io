import { cvSchema } from "@/types/cv";

export const cvSaar = cvSchema.parse({
  "name": "Luis Angel Gutierrez Cantuta",
  "title": "Desarrollador junior de software · PHP y Laravel",
  "location": "La Paz, Bolivia",
  "profile": "Egresado de Ingeniería de Sistemas. Desarrollo sistemas de gestión con PHP y Laravel 11, 12 y 13. Tengo experiencia en diseño de bases de datos e integraciones mediante APIs REST.",
  "contact": [
    { "service": "gmail", "label": "angelgcdev@gmail.com", "href": "mailto:angelgcdev@gmail.com" },
    { "service": "whatsapp", "label": "+591 74903382", "href": "https://wa.me/59174903382" },
    { "service": "linkedin", "label": "linkedin.com/in/angelgcdev", "href": "https://www.linkedin.com/in/angelgcdev/" },
    { "service": "github", "label": "github.com/angelgcdev", "href": "https://github.com/angelgcdev" }
  ],
  "experience": [
    {
      "role": "Pasante de Desarrollo de Software",
      "organization": "Importadora Miranda",
      "period": "Octubre de 2026 – actualidad",
      "details": [
        "Colaboré en el mantenimiento del sistema anterior y desarrollé reportes PDF de inventario. También implementé la reserva y liberación automática de stock.",
        "Colaboré en la interfaz del nuevo Shop. Desarrollé APIs para los módulos de trabajo y contacto e integré la consulta de productos con el sistema anterior en Laravel.",
        "Participé en el desarrollo de El Carguero en equipo. Diseñé su base de datos y desarrollé el módulo de finalización de compra."
      ]
    },
    {
      "role": "Proyecto de grado · Sistema distribuido",
      "organization": "Importadora Miranda",
      "period": "2025",
      "details": [
        "Desarrollé una aplicación web con Next.js, NestJS y PostgreSQL, con comunicación en tiempo real mediante Socket.IO para coordinar dispositivos Android."
      ]
    },
    {
      "role": "Pasante de Desarrollo de Software",
      "organization": "Posgrado UPEA",
      "period": "Junio – diciembre de 2024",
      "details": [
        "Desarrollé un prototipo para automatizar la difusión de publicaciones institucionales con Node.js, Express, Playwright y PostgreSQL."
      ]
    }
  ],
  "education": {
    "program": "Licenciatura en Ingeniería de Sistemas",
    "institution": "Universidad Pública de El Alto (UPEA)",
    "status": "Egresado"
  },
  "skills": [
    { "label": "Backend e integraciones", "value": "PHP, Laravel 11, 12 y 13, APIs REST, webhooks" },
    { "label": "Bases de datos", "value": "PostgreSQL, MySQL" },
    { "label": "Frontend", "value": "HTML5, CSS3, JavaScript, Tailwind CSS" },
    { "label": "Trabajo colaborativo", "value": "Git, GitHub, ramas y pull requests" }
  ],
  "languages": "Español nativo · Inglés A2"
});
