export const cvPortraitPath = "/images/perfil-cv.png";
export const cvPdfFileName = "CV-Luis-Angel-Gutierrez-Cantuta-SAAR.pdf";
export const cvPdfUrl = process.env.NODE_ENV === "development"
  ? "/cv/saar/pdf"
  : `/documentos/${cvPdfFileName}`;

export const cvPortfolio = {
  href: "https://angelgcdev-github-io.vercel.app/",
  qrSrc: "/images/cv/portafolio-qr.png",
  label: "Ver portafolio",
};

export const cvContactIcons = {
  gmail: { name: "Gmail", src: "/images/cv/gmail.png" },
  whatsapp: { name: "WhatsApp", src: "/images/cv/whatsapp.png" },
  linkedin: { name: "LinkedIn", src: "/images/cv/linkedin.png" },
  github: { name: "GitHub", src: "/images/cv/github.png" },
} as const;

export const cvHeadings = {
  profile: "Perfil profesional",
  experience: "Experiencia y proyectos",
  education: "Educación",
  skills: "Habilidades y herramientas",
} as const;
