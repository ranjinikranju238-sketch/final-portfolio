import { Code, Palette, Cloud } from "lucide-react";

const highlights = [
  { icon: Code, label: "Full Stack Dev", desc: "Django & Flask" },
  { icon: Palette, label: "UI/UX Design", desc: "Figma & Prototyping" },
  { icon: Cloud, label: "Cloud Computing", desc: "AWS & Supabase" },
];

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="container max-w-4xl">
      <h2 className="section-title">
        About <span className="gradient-text">Me</span>
      </h2>
      <p className="section-subtitle">Get to know me better</p>

      <p className="text-muted-foreground leading-relaxed text-center mb-12">
        I am a motivated Python Full Stack Developer currently pursuing a
        Bachelor of Computer Application (BCA). I specialize in backend
        development using Django and Flask, UI/UX design using Figma, and
        cloud-based applications. I focus on clean code, scalable architecture,
        and building real-world solutions that are efficient and user-friendly.
      </p>

      <div className="grid sm:grid-cols-3 gap-6">
        {highlights.map((h) => (
          <div key={h.label} className="glass-card rounded-2xl p-6 text-center gradient-border">
            <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <h.icon size={22} className="text-primary-foreground" />
            </div>
            <h3 className="font-semibold mb-1">{h.label}</h3>
            <p className="text-sm text-muted-foreground">{h.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
