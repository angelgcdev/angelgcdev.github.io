import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium"],
  outputFileTracingIncludes: {
    "/cv/saar/pdf": [
      "./node_modules/@sparticuz/chromium/bin/*.br",
      "./public/images/cv/*.png",
      "./public/images/perfil-cv.png",
      "./public/images/grid-cells.svg",
      "./public/images/grain.svg",
    ],
  },
  async redirects() {
    const redirects = [
      { source: "/documentos/CV-ANGELGCDEV.pdf", destination: "/cv/saar/pdf", permanent: true },
      { source: "/documentos/CV-Luis-Angel-Gutierrez-Cantuta-SAAR.pdf", destination: "/cv/saar/pdf", permanent: true },
    ];
    if (process.env.NODE_ENV !== "development") {
      redirects.push({ source: "/cv/saar", destination: "/", permanent: false });
    }
    return redirects;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
