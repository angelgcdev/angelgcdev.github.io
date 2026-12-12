"use client";

import pixels from "./pixel-details.module.css";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/navigation";

const sectionSelectors = [
  "home",
  ...SECTION_IDS,
  "previous-projects",
]
  .map((id) => `#${id}`)
  .join(", ");

const screens = [
  ["home", "Inicio"],
  ["portfolio", "Proyectos"],
  ["experience", "Experiencia"],
  ["previous-projects", "Proyectos anteriores"],
  ["aboutme", "Sobre mí"],
  ["skills", "Habilidades e idiomas"],
  ["contact", "Contacto"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(sectionSelectors);
    let frame = 0;
    let anchor = window.scrollY;
    const threshold = 12;

    function updateHeader() {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      setAtTop(y === 0);

      // Accumulate small scroll deltas and ignore trackpad jitter.
      if (y === 0 || Math.abs(y - anchor) >= threshold) {
        setHidden(y > anchor);
        anchor = y;
      }

      const activationLine = Math.max((header.current?.offsetHeight ?? 72) + 56, window.innerHeight * 0.35);
      let visibleSection = "home";

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        visibleSection = section.id;
      }

      if (
        Math.ceil(window.scrollY + window.innerHeight) >=
        document.documentElement.scrollHeight
      ) {
        visibleSection = "contact";
      }

      setActiveSection(visibleSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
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

  const navSection = activeSection === "previous-projects" ? "portfolio" : activeSection;
  const screen = activeSection === "languages" ? "skills" : activeSection;

  return (
    <header
      ref={header}
      className="pointer-events-none sticky top-0 z-30"
    >
      <div
        className={`pointer-events-auto motion-safe:transition-[transform,background-color,backdrop-filter] motion-safe:duration-350 motion-safe:ease-in-out has-[:focus-visible]:transform-none has-[:focus-visible]:duration-0 ${
          hidden && !menuOpen ? "transform-[translateY(-100%)]" : "transform-none"
        } ${atTop && !menuOpen ? "bg-transparent" : "bg-background/85 backdrop-blur-md"}`}
      >
        <div className="relative mx-auto flex min-h-[4.5rem] max-w-[79rem] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label="angelgcdev, inicio"
            aria-current={activeSection === "home" ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-12 shrink-0 items-center text-headline-md font-bold tracking-tight text-primary transition-colors hover:text-tertiary-container"
          >
            <span aria-hidden="true" className={pixels.brandMark} />
            <span>angel<span className="font-[family-name:ui-monospace,monospace] text-tertiary">gcdev</span></span>
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex min-h-12 items-center gap-2 bg-card/75 px-4 hover:bg-tertiary/15 md:hidden"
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
            className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-2 bg-background p-4 md:static md:flex md:flex-row md:items-center md:gap-4 md:bg-transparent md:p-0 lg:gap-6`}
          >
            {NAV_ITEMS.map(({ label, sectionId }) => (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                aria-current={
                  navSection === sectionId ? "location" : undefined
                }
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center px-2 text-secondary underline-offset-6 transition-colors hover:text-tertiary focus-visible:outline-2 focus-visible:outline-tertiary aria-[current=location]:text-tertiary aria-[current=location]:underline md:px-0"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <nav
        aria-label="Accesos por sección"
        className="pointer-events-auto fixed top-1/2 right-1 hidden -translate-y-1/2 flex-col xl:[@media(min-height:30rem)]:flex 2xl:right-5"
      >
        {screens.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={screen === id ? "location" : undefined}
            className="group relative grid size-11 place-items-center text-secondary/50 hover:text-tertiary focus-visible:text-tertiary aria-[current=location]:text-tertiary"
          >
            <span className="pointer-events-none absolute right-full bg-background px-3 py-2 text-sm whitespace-nowrap text-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">
              {label}
            </span>
            <span className="size-2 bg-current group-aria-[current=location]:scale-150 motion-safe:transition-transform" />
          </a>
        ))}
      </nav>
    </header>
  );
}
