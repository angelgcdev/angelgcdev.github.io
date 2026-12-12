import Image from "next/image";
import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Languages from "@/components/languages";
import Portfolio from "@/components/portfolio";
import ScrollStars from "@/components/scroll-stars";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <div className="relative isolate bg-[#080f26]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[43rem] overflow-hidden [mask-image:linear-gradient(black_62%,transparent)] md:h-[53rem]">
        <Image
          src="/images/galaxy-hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-right opacity-55 md:object-[right_30%] md:opacity-100"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#050b1d]/90 via-[#050b1d]/45 to-transparent md:from-[#050b1d]/25 md:via-transparent" />
      </div>
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 -z-10 opacity-[0.28] sm:opacity-[0.48]" />
      <ScrollStars />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-background focus:p-3">
        Saltar al contenido
      </a>
      <Header />
      <main id="content" className="overflow-x-clip">
        <div className="relative mx-auto max-w-[79rem] px-5 sm:px-8 lg:px-12">
          <Hero />
          <div className="space-y-24 pb-24 sm:space-y-32 sm:pb-32">
            <Portfolio />
            <AboutMe />
            <Experience />
            <Skills />
            <Languages />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
