import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Inter, Fira_Sans } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Angel Gutierrez | Desarrollador de Software",
  description:
    "Portafolio de Angel Gutierrez, desarrollador web con experiencia en PHP, Laravel y sistemas de gestión de ventas e inventario.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${firaSans.variable} dark`}>
      <body
        className="font-sans antialiased bg-background text-foreground tracking-normal leading-relaxed text-body-md"
      >
        {children}
      </body>
    </html>
  );
}
