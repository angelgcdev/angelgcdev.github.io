import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen scroll-mt-[10vh] flex flex-col items-center justify-center px-4 pt-20 bg-background"
    >
<<<<<<< HEAD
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
=======
      <div className="text-center max-w-4xl mx-auto  tracking-wide leading-snug font-bold">
        <h1 className="text-4xl md:text-7xl text-white mb-6 leading-tight text-wrap-balance">
          Descubre mi portafolio <br />
          como desarrollador web
        </h1>
        <p className="text-2xl md:text-4xl text-gray-300 mb-8">
          CREANDO EXPERIENCIAS DIGITALES
          <span className="text-purple-500">.</span>
        </p>
        <Link
          href="#portfolio"
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:scale-105 transition-all focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none shadow-md shadow-purple-500/50"
>>>>>>> 0291d388a8e318e69fa2b0f12accdcab38a70d6c
        >
          Ver Proyectos
        </Link>
      </div>
    </section>
  );
}
