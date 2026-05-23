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
      className="bg-background scroll-mt-[10vh] py-20 flex items-center"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-primary font-mono text-label-md uppercase tracking-wider mb-8 lg:hidden">
          Contacto
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {contactInfo.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.label}
                className="flex flex-col gap-4 p-6 bg-card/50 text-card-foreground border border-border/40 rounded-lg transition-all duration-500 hover:border-tertiary/30 hover:bg-card"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-tertiary/10 text-tertiary">
                  <Icon size={20} />
                </div>
                 <div>
                   <h3 className="text-secondary font-mono text-label-md uppercase tracking-wider mb-1">
                     {info.label}
                   </h3>
                   {info.link ? (
                     <a
                       href={info.link}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="text-foreground hover:text-tertiary font-sans font-medium text-body-md transition-colors break-all"
                     >
                       {info.value}
                     </a>
                   ) : (
                     <p className="text-foreground font-sans font-medium text-body-md break-all">
                       {info.value}
                     </p>
                   )}
                 </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
