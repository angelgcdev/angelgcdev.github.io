import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Languages from "@/components/languages";
import Portfolio from "@/components/portfolio";
import Skills from "@/components/skills";
import TwinklingStars from "@/components/twinkling-stars";

export default function Home() {
  return (
    <div className="relative isolate bg-[#080f26]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_at_72%_34%,#10203f,transparent_68%)]">
        <div className="starfield absolute inset-0 opacity-[0.28] sm:opacity-[0.48]" />
        <TwinklingStars />
      </div>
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
