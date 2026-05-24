"use client";

import Sidebar from "@/components/sidebar";
import Spotlight from "@/components/spotlight";
import AboutMe from "@/components/about-me";
import Experience from "@/components/experience";
import Portfolio from "@/components/portfolio";
import Skills from "@/components/skills";
import Languages from "@/components/languages";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Spotlight />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 lg:px-24">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar />
          <main id="content" className="lg:w-1/2 space-y-24 py-12 lg:py-24">
            <AboutMe />
            <Experience />
            <Portfolio />
            <Skills />
            <Languages />
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
