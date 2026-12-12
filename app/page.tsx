import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Languages from "@/components/languages";
import Portfolio from "@/components/portfolio";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-background focus:p-3">
        Saltar al contenido
      </a>
      <Header />
      <main id="content" className="overflow-x-clip bg-[#0a1537] bg-[radial-gradient(ellipse_38rem_31rem_at_68%_14rem,#22497a_0%,#15336180_46%,transparent_100%),radial-gradient(ellipse_67rem_37rem_at_44%_24rem,#0e204e_0%,transparent_100%)]">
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
    </>
  );
}
