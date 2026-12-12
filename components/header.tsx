"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-30 bg-background/75 backdrop-blur-md">
      <div className="relative mx-auto flex min-h-[4.5rem] max-w-[79rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#home" onClick={() => setMenuOpen(false)} className="inline-flex min-h-11 items-center gap-2.5 font-semibold tracking-tight hover:text-tertiary">
          <span className="relative isolate h-9 w-12 shrink-0 before:pointer-events-none before:absolute before:-inset-2 before:-z-10 before:bg-[radial-gradient(ellipse_at_57%_40%,#ffcd7061,transparent_29%),radial-gradient(ellipse_at_center,#55eaff88_12%,#1686cf55_43%,transparent_70%)] before:blur-[2px]">
            <Image
              src="/images/hero-glass.webp"
              alt=""
              fill
              sizes="48px"
              className="scale-110 object-contain brightness-125 [mask-image:radial-gradient(ellipse_at_center,black_44%,transparent_73%)]"
            />
          </span>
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
          {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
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
            <a key={sectionId} href={`#${sectionId}`} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center px-2 text-sm text-secondary transition-colors hover:text-tertiary md:px-0">
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="inline-flex min-h-11 items-center gap-2 self-start border border-tertiary/50 px-3 text-sm font-semibold text-tertiary transition-colors hover:bg-tertiary/10 md:self-auto">
            Contacto <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
