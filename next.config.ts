import type { NextConfig } from "next";
import { cvPdfUrl } from "./lib/cv-presentation";

const nextConfig: NextConfig = {
  async redirects() {
    const redirects = [
      { source: "/cv/saar/pdf", destination: cvPdfUrl, permanent: false },
      { source: "/documentos/CV-ANGELGCDEV.pdf", destination: cvPdfUrl, permanent: false },
      { source: "/documentos/CV-Luis-Angel-Gutierrez-Cantuta-SAAR.pdf", destination: cvPdfUrl, permanent: false },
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
