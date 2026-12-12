"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/navigation";

const sectionSelectors = ["home", ...SECTION_IDS, "previous-projects", "contact"]
  .map((id) => `#${id}`)
  .join(", ");

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(sectionSelectors);
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const activationLine = (header.current?.offsetHeight ?? 72) + 56;
      let visibleSection = "home";

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        visibleSection = section.id;
      }

      if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
        visibleSection = "contact";
      }

      setActiveSection(visibleSection === "previous-projects" ? "portfolio" : visibleSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header ref={header} className="sticky top-0 z-30 bg-[#071022]/65 backdrop-blur-[3px]">
      <div className="relative mx-auto flex min-h-[4.5rem] max-w-[79rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          aria-current={activeSection === "home" ? "location" : undefined}
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-11 items-center gap-2.5 font-semibold tracking-tight hover:text-tertiary"
        >
          angelgcdev
        </a>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex min-h-11 items-center gap-2 border border-tertiary/50 px-3 text-sm hover:bg-tertiary/10 md:hidden"
        >
          {menuOpen ? (
            <X size={17} aria-hidden="true" />
          ) : (
            <Menu size={17} aria-hidden="true" />
          )}
          Menú
        </button>
        <nav
          id="site-nav"
          aria-label="Navegación principal"
          onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false);
              menuButton.current?.focus();
            }
          }}
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 bg-background p-5 md:static md:flex md:flex-row md:items-center md:gap-5 md:bg-transparent md:p-0 lg:gap-7`}
        >
          {NAV_ITEMS.map(({ label, sectionId }) => (
            <a
              key={sectionId}
              href={`#${sectionId}`}
              aria-current={activeSection === sectionId ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center px-2 text-sm text-secondary underline-offset-6 transition-colors hover:text-tertiary focus-visible:outline-2 focus-visible:outline-tertiary aria-[current=location]:text-tertiary aria-[current=location]:underline md:px-0"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center gap-2 self-start border border-tertiary/50 px-3 text-sm font-semibold text-tertiary underline-offset-6 transition-colors hover:bg-tertiary/10 focus-visible:outline-2 focus-visible:outline-tertiary aria-[current=location]:bg-tertiary/10 aria-[current=location]:underline md:self-auto"
          >
            Contacto <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
