import ScrollReveal from "@/components/scroll-reveal";
import styles from "./background.module.css";
import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Languages from "@/components/languages";
import Portfolio, { PreviousProjects } from "@/components/portfolio";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <div className={`${styles.background} relative isolate`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:p-4">
        Saltar al contenido
      </a>
      <ScrollReveal />
      <Header />
      <main id="content" className="overflow-x-clip">
        <div className={`${styles.sections} relative mx-auto max-w-[79rem] px-4 sm:px-8 lg:px-12`}>
          <Hero />
          <Portfolio />
          <Experience />
          <PreviousProjects />
          <AboutMe />
          <div className="flex flex-col gap-12 lg:gap-16">
            <Skills />
            <Languages />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
