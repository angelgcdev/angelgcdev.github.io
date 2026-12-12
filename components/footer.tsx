import { ArrowUpRight } from "lucide-react";
import SectionTitle from "@/components/section-title";

const socialLinks = [
  { href: "https://github.com/angelgcdev", label: "GitHub" },
  { href: "https://linkedin.com/in/angelgcdev", label: "LinkedIn" },
  { href: "https://wa.me/59174903382", label: "WhatsApp" },
  { href: "https://www.facebook.com/luisangel.gutierrezcantuta", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-28 bg-[#0a1537] bg-[radial-gradient(ellipse_at_top_right,#183464,transparent_65%)]">
      <div className="mx-auto max-w-[79rem] px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12">
        <SectionTitle>Contacto</SectionTitle>
        <ul className="flex flex-wrap gap-3">
          {socialLinks.map(({ href, label }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-card/60 px-4 text-sm transition-colors hover:bg-tertiary/10 hover:text-tertiary">
                {label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12 py-6 text-sm text-secondary">
          © {new Date().getFullYear()} Luis Angel Gutierrez Cantuta
        </p>
      </div>
    </footer>
  );
}
