"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
    <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:flex-col lg:justify-between py-12 lg:py-24">
      <div>
        {/* Profile Info */}
        <section className="space-y-4">
          <h1 className="text-headline-lg font-bold tracking-tight text-foreground font-sans">
            Luis Angel Gutierrez Cantuta
          </h1>
          <h2 className="text-headline-md font-medium text-primary font-sans">
            Ingeniero de Sistemas
          </h2>
          <p className="max-w-[30rem] text-body-md text-secondary leading-relaxed font-sans">
            Apasionado por crear experiencias digitales innovadoras y
            eficientes.
          </p>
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
                  <div
                    className={`h-[1px] bg-primary transition-all duration-300 ${
                      activeSection === item.sectionId
                        ? "w-8 opacity-100"
                        : "w-0 opacity-0"
                    }`}
                  />

                  <span
                    className={`text-label-md transition-colors duration-300 ${
                      activeSection === item.sectionId
                        ? "text-tertiary"
                        : "text-secondary group-hover:text-foreground"
                    }`}
                  >
                    {item.number}.
                  </span>
                  <span
                    className={`text-body-md transition-colors duration-300 ${
                      activeSection === item.sectionId
                        ? "text-foreground"
                        : "text-secondary group-hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <div className="mt-10 lg:mt-16">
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
                <link.icon size={24} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
