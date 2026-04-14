import { Code, Palette, Cloud } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Full Stack Web Development",
    desc: "Scalable applications with Python, Django, Flask, and modern frontend technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-friendly interfaces designed in Figma with research-driven UX decisions.",
  },
  {
    icon: Cloud,
    title: "Cloud & API Integration",
    desc: "Modern deployment with cloud platforms and robust REST API integration.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-24">
    <div className="container">
      <h2 className="section-title">
        My <span className="gradient-text">Services</span>
      </h2>
      <p className="section-subtitle">What I can do for you</p>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {services.map((s) => (
          <div key={s.title} className="glass-card rounded-2xl p-8 text-center gradient-border">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <s.icon size={26} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-bold mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
