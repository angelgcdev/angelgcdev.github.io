import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Facebook, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 relative">
              <Image
                src="/logo.svg"
                alt="logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-foreground font-bold tracking-wider font-sans text-sm">
              ANGELGCDEV
            </span>
          </div>

          <p className="text-muted-foreground text-xs text-center md:text-left font-sans">
            © {new Date().getFullYear()} Luis Angel Gutierrez Cantuta. Todos
            los derechos reservados.
          </p>

          <div className="flex gap-3">
            <a
              href="https://wa.me/74903382"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center border border-border/40 hover:border-tertiary/30 rounded text-muted-foreground hover:text-tertiary hover:bg-accent/50 transition-all duration-300 hover:-translate-y-0.5"
              aria-label="WhatsApp"
            >
              <Phone size={18} />
            </a>
            <a
              href="https://github.com/angelgcdev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center border border-border/40 hover:border-tertiary/30 rounded text-muted-foreground hover:text-tertiary hover:bg-accent/50 transition-all duration-300 hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/angelgcdev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center border border-border/40 hover:border-tertiary/30 rounded text-muted-foreground hover:text-tertiary hover:bg-accent/50 transition-all duration-300 hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://www.facebook.com/luisangel.gutierrezcantuta"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center border border-border/40 hover:border-tertiary/30 rounded text-muted-foreground hover:text-tertiary hover:bg-accent/50 transition-all duration-300 hover:-translate-y-0.5"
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
