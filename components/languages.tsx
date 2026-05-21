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
        <h3 className="text-3xl font-bold text-center mb-12 text-foreground font-sans tracking-tighter">
          Idiomas
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="flex flex-col gap-4 p-8 bg-card text-card-foreground border border-border/40 rounded transition-all duration-300 hover:bg-accent/50 hover:border-tertiary/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-tertiary/5"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-2xl font-bold text-foreground font-sans tracking-tight">{lang.name}</h3>
                <span className="text-tertiary font-mono text-xs bg-tertiary/10 px-3 py-1 rounded">
                  {lang.level}
                </span>
              </div>
              
              <div className="w-full bg-muted rounded h-2.5 mt-4 overflow-hidden">
                <div 
                  className="bg-tertiary h-full rounded transition-all duration-1000 ease-out" 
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
