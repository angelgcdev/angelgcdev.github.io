import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Languages from "@/components/languages";
import Portfolio, { PreviousProjects } from "@/components/portfolio";
import Skills from "@/components/skills";
import Starfield from "@/components/starfield";

export default function Home() {
  return (
    <div className="relative isolate bg-[#080f26]">
      <Starfield />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:p-4">
        Saltar al contenido
      </a>
      <Header />
      <main id="content" className="overflow-x-clip">
        <div className="relative mx-auto max-w-[79rem] px-4 sm:px-8 lg:px-12">
          <Hero />
          <div className="grid grid-cols-1 gap-16 sm:gap-20 lg:gap-24">
            <Portfolio />
            <Experience />
            <PreviousProjects />
            <AboutMe />
            <Skills />
            <Languages />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
