import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import SectionTitle from "@/components/section-title";

const socialLinks = [
  { href: "https://github.com/angelgcdev", label: "GitHub", logo: "/images/github.svg" },
  { href: "https://linkedin.com/in/angelgcdev", label: "LinkedIn", logo: "/images/linkedin.svg" },
  { href: "https://wa.me/59174903382", label: "WhatsApp", logo: "/images/whatsapp.svg" },
  { href: "https://www.facebook.com/luisangel.gutierrezcantuta", label: "Facebook", logo: "/images/facebook.svg" },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-28 bg-[radial-gradient(ellipse_at_bottom_right,#11355c,transparent_68%)]">
      <div className="mx-auto max-w-[79rem] px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12">
        <SectionTitle>Contacto</SectionTitle>
        <ul className="flex flex-wrap gap-3">
          {socialLinks.map(({ href, label, logo }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-card/60 px-4 text-sm transition-colors hover:bg-tertiary/10 hover:text-tertiary">
                <Image src={logo} alt="" width={20} height={20} className="size-5 shrink-0 object-contain" />
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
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
