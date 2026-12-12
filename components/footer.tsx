import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import SectionTitle from "@/components/section-title";
import { CV_DOWNLOAD_PATH } from "@/lib/navigation";

const socialLinks = [
  {
    href: "https://linkedin.com/in/angelgcdev",
    label: "LinkedIn",
    logo: "/images/linkedin.svg",
  },
  {
    href: "https://github.com/angelgcdev",
    label: "GitHub",
    logo: "/images/github.svg",
  },
];

const whatsappMessage = "Hola, Luis Angel. Vi tu portafolio y me gustaría conversar contigo sobre una oportunidad de desarrollo de software.";
const whatsappLink = `https://wa.me/59174903382?text=${encodeURIComponent(whatsappMessage)}`;
const secondaryLinkClass = "inline-flex min-h-11 items-center gap-2 rounded-md bg-card/60 px-3 text-sm font-medium text-secondary transition-colors hover:bg-tertiary/10 hover:text-tertiary sm:px-4";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-28 bg-[radial-gradient(ellipse_at_bottom_right,#11355c,transparent_68%)]"
    >
      <div className="mx-auto max-w-[79rem] px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12">
        <SectionTitle>Contacto</SectionTitle>
        <p className="max-w-lg text-lg leading-relaxed text-secondary sm:text-xl">
          ¿Tienes una oportunidad de desarrollo de software? Hablemos.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-tertiary px-5 text-sm font-semibold text-background transition-colors hover:bg-tertiary-container active:bg-[#4bd9d2] sm:w-auto"
        >
          <Image src="/images/whatsapp.svg" alt="" width={22} height={22} className="shrink-0" />
          Escríbeme por WhatsApp
          <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
        </a>
        <ul className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          {socialLinks.map(({ href, label, logo }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryLinkClass}
              >
                <Image
                  src={logo}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 shrink-0 object-contain"
                />
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href={CV_DOWNLOAD_PATH} download className={secondaryLinkClass}>
              <Download size={18} aria-hidden="true" />
              Descargar CV
            </a>
          </li>
        </ul>
        <p className="mt-12 py-6 text-sm text-secondary text-center">
          © {new Date().getFullYear()} Luis Angel Gutierrez Cantuta
        </p>
      </div>
    </footer>
  );
}
