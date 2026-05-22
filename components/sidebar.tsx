"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Facebook, Phone } from "lucide-react";
import { NAV_ITEMS } from "@/lib/navigation";

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // Adjust to catch section when it's in the upper part of the viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.sectionId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { icon: Github, href: "https://github.com/angelgcdev", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/angelgcdev",
      label: "LinkedIn",
    },
    { icon: Phone, href: "https://wa.me/74903382", label: "WhatsApp" },
    {
      icon: Facebook,
      href: "https://www.facebook.com/luisangel.gutierrezcantuta",
      label: "Facebook",
    },
  ];

  return (
    <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        {/* Profile Info */}
        <section className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground font-sans">
            Luis Angel Gutierrez Cantuta
          </h1>
          <h2 className="text-xl font-medium text-secondary font-sans">
            Desarrollador Web
          </h2>
          <p className="max-w-[30rem] text-sm text-secondary leading-relaxed font-sans">
            Apasionado por crear experiencias digitales innovadoras y
            eficientes.
          </p>
          <div className="relative w-full max-w-xs aspect-square rounded-lg overflow-hidden border border-border/40 grayscale hover:grayscale-0 transition-all duration-500 mt-6">
            <Image
              src="/images/perfil.jpg"
              alt="Foto de perfil"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="/documentos/CV-ANGELGCDEV.pdf"
              download
              className="inline-block px-6 py-3 border border-tertiary text-tertiary hover:bg-tertiary/10 font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Descargar CV
            </a>
            <a
              href="#contact"
              className="inline-block px-6 py-3 border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground font-mono text-xs uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Contáctame
            </a>
          </div>
        </section>

        {/* Navigation */}
        <nav className="mt-16 hidden lg:block">
          <ul className="space-y-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.sectionId}>
                <Link
                  href={`#${item.sectionId}`}
                  className="group flex items-center gap-3 text-sm font-mono transition-all duration-300"
                >
                  <span
                    className={`text-xs transition-colors duration-300 ${
                      activeSection === item.sectionId
                        ? "text-tertiary"
                        : "text-secondary group-hover:text-foreground"
                    }`}
                  >
                    {item.number}.
                  </span>
                  <span
                    className={`text-sm transition-colors duration-300 ${
                      activeSection === item.sectionId
                        ? "text-foreground"
                        : "text-secondary group-hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                  <div
                    className={`h-[1px] bg-tertiary transition-all duration-300 ${
                      activeSection === item.sectionId
                        ? "w-8 opacity-100"
                        : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <div className="mt-10 lg:mt-0">
        <ul className="flex flex-wrap gap-6">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-secondary hover:text-tertiary transition-all duration-300 hover:-translate-y-0.5"
              >
                <link.icon size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
