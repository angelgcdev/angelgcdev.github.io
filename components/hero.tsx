import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen scroll-mt-[10vh] flex flex-col items-center justify-center px-4 pt-20 bg-background"
    >
      <div className="text-center max-w-4xl mx-auto tracking-tight leading-snug font-bold">
        <h2 className="text-headline-lg md:text-display text-foreground mb-6 leading-tight font-sans tracking-tighter">
          Descubre mi portafolio <br />
          como desarrollador web
        </h2>
        <h2 className="text-headline-md md:text-headline-lg text-muted-foreground mb-8 tracking-wide font-sans font-semibold">
          CREANDO EXPERIENCIAS DIGITALES
          <span className="text-tertiary">.</span>
        </h2>
        <Link
          href="#portfolio"
          className="inline-block px-6 py-3 border border-primary text-primary hover:bg-primary/10 font-mono text-label-md uppercase tracking-wider rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Ver Proyectos
        </Link>
      </div>
    </section>
  );
}
