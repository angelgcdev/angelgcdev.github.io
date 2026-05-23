import React from "react";

const languages = [
  { name: "Español", level: "Nativo", percentage: 100 },
  { name: "Inglés", level: "Nivel A2 (Básico - Intermedio)", percentage: 40 },
];

export default function Languages() {
  return (
    <section
      id="languages"
      className="bg-background pb-20 pt-4 scroll-mt-[10vh]"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Idiomas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="flex flex-col gap-4 p-8 bg-card/50 text-card-foreground border border-border/40 rounded-lg transition-all duration-500 hover:border-tertiary/30 hover:bg-card"
            >
               <div className="flex justify-between items-center mb-2">
                 <h3 className="text-headline-md font-bold text-foreground font-sans tracking-tight">{lang.name}</h3>
                 <span className="text-tertiary font-mono text-code bg-tertiary/10 px-2 py-0.5 rounded uppercase tracking-wider">
                   {lang.level}
                 </span>
               </div>
              
              <div className="w-full bg-muted rounded-full h-1.5 mt-4 overflow-hidden">
                <div 
                  className="bg-tertiary h-full rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${lang.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
