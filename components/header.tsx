"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="h-16 md:h-[10vh] fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="flex items-center justify-between px-8 h-full max-w-7xl mx-auto w-full">
        <div>
          <Link
            href="#home"
            className="inline-block rounded-full transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Image
              src="/logo.svg"
              alt="logo"
              width={50}
              height={50}
              className="cursor-pointer"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#aboutme"
            className="group text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <span className="text-tertiary">01.</span>
            <span className="font-sans">Acerca de mi</span>
          </Link>
          <Link
            href="#portfolio"
            className="group text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <span className="text-tertiary">02.</span>
            <span className="font-sans">Portafolio</span>
          </Link>
          <Link
            href="#skills"
            className="group text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <span className="text-tertiary">03.</span>
            <span className="font-sans">Habilidades</span>
          </Link>
          <Link
            href="https://angelgcdev.github.io/experimentos-y-apuntes/"
            target="_blank"
            className="group text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <span className="text-tertiary">04.</span>
            <span className="font-sans">Experimentos</span>
          </Link>
          <Link
            href="#contact"
            className="group text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <span className="text-tertiary">05.</span>
            <span className="font-sans">Contáctame</span>
          </Link>
        </nav>

        {/* Mobile Navigation Dropdown */}
        <nav
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-sm flex-col gap-5 p-6 border-b border-border/50`}
        >
          <Link
            href="#aboutme"
            onClick={closeMenu}
            className="text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span className="text-tertiary">01.</span>
            <span className="font-sans">Acerca de mi</span>
          </Link>
          <Link
            href="#portfolio"
            onClick={closeMenu}
            className="text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span className="text-tertiary">02.</span>
            <span className="font-sans">Portafolio</span>
          </Link>
          <Link
            href="#skills"
            onClick={closeMenu}
            className="text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span className="text-tertiary">03.</span>
            <span className="font-sans">Habilidades</span>
          </Link>
          <Link
            href="https://angelgcdev.github.io/experimentos-y-apuntes/"
            onClick={closeMenu}
            target="_blank"
            className="text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span className="text-tertiary">04.</span>
            <span className="font-sans">Experimentos y apuntes</span>
          </Link>
          <Link
            href="#contact"
            onClick={closeMenu}
            className="text-body-md font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span className="text-tertiary">05.</span>
            <span className="font-sans">Contáctame</span>
          </Link>
        </nav>

        <button
          onClick={toggleMenu}
          className="md:hidden text-foreground hover:text-tertiary transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </button>
      </div>
    </header>
  );
}
