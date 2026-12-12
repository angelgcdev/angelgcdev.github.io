import pixels from "./pixel-details.module.css";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CvDownloadButton } from "@/components/cv/cv-download-button";
import SectionTitle from "@/components/section-title";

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

const whatsappMessage =
  "Hola, Luis Angel. Vi tu portafolio y me gustaría conversar contigo sobre una oportunidad de desarrollo de software.";
const whatsappLink = `https://wa.me/59174903382?text=${encodeURIComponent(whatsappMessage)}`;
const secondaryLinkClass =
  "inline-flex min-h-12 items-center gap-2 bg-card/60 px-4 font-medium text-secondary transition-colors hover:bg-tertiary/10 hover:text-tertiary";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="grid scroll-mt-18 items-center py-10 md:min-h-[80svh]"
    >
      <div className="mx-auto w-full max-w-[79rem] px-4 sm:px-8 lg:px-12">
        <SectionTitle>Contacto</SectionTitle>
        <p
          data-reveal="up"
          className="max-w-lg text-secondary  min-[641px]:leading-normal"
        >
          ¿Tienes una oportunidad de desarrollo de software? Hablemos.
        </p>
        <a
          data-reveal="up"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`${pixels.action} mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-tertiary px-4 font-semibold text-background transition-colors hover:bg-tertiary-container active:bg-[#4bd9d2] sm:w-auto`}
        >
          <Image
            src="/images/whatsapp.svg"
            alt=""
            width={22}
            height={22}
            className="shrink-0"
          />
          Escríbeme por WhatsApp
          <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
        </a>
        <ul data-reveal="up" className="mt-6 flex flex-wrap gap-2 sm:gap-4">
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
            <CvDownloadButton className={secondaryLinkClass} iconFirst />
          </li>
        </ul>
        <p data-reveal="up" className="mt-12 py-6 text-secondary text-center">
          © {new Date().getFullYear()} Luis Angel Gutierrez Cantuta
        </p>
      </div>
    </footer>
  );
}
