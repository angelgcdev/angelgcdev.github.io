import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Facebook, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 relative opacity-80">
              <Image
                src="/logo.svg"
                alt="logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-foreground font-bold tracking-wider font-sans text-xs uppercase">
              ANGELGCDEV
            </span>
          </div>

          <p className="text-muted-foreground text-[11px] text-center md:text-left font-mono">
            © {new Date().getFullYear()} Luis Angel Gutierrez Cantuta.
          </p>

          <div className="flex gap-5">
            <a
              href="https://wa.me/74903382"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tertiary transition-all duration-300 hover:-translate-y-0.5"
              aria-label="WhatsApp"
            >
              <Phone size={18} />
            </a>
            <a
              href="https://github.com/angelgcdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tertiary transition-all duration-300 hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/angelgcdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tertiary transition-all duration-300 hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://www.facebook.com/luisangel.gutierrezcantuta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-tertiary transition-all duration-300 hover:-translate-y-0.5"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
