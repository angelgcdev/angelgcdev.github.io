import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const contactInfo = [
  {
    label: "Email",
    value: "angelgcdev@gmail.com",
    icon: Mail,
    link: "mailto:angelgcdev@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+591 74903382",
    icon: Phone,
    link: "https://wa.me/74903382",
  },
  {
    label: "Location",
    value: "Bolivia",
    icon: MapPin,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/angelgcdev",
    icon: Linkedin,
    link: "https://linkedin.com/in/angelgcdev",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-background min-h-screen scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-foreground font-sans tracking-tighter">
          Contáctame
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactInfo.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.label}
                className="flex flex-col items-center gap-4 p-8 bg-card text-card-foreground border border-border/40 rounded transition-all duration-300 hover:bg-accent/50 hover:border-tertiary/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-tertiary/5"
              >
                <div className="p-3 bg-tertiary/10 rounded text-tertiary">
                  <Icon size={24} />
                </div>
                <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-wider">
                  {info.label}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-tertiary font-sans font-semibold text-center break-all transition-colors text-sm"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-foreground font-sans font-semibold text-center break-all text-sm">
                    {info.value}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
