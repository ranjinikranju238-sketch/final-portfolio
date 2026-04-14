import { ExternalLink, Layers, Globe, Cloud } from "lucide-react";

const projects = [
  {
    title: "DevStack Hub",
    desc: "Full-stack web application using Python (Django/Flask) and MySQL with CRUD operations and backend logic.",
    icon: Layers,
    tags: ["Python", "Django", "MySQL", "CRUD"],
  },
  {
    title: "PyWeb Portal",
    desc: "Dynamic portal with REST APIs, responsive UI, and optimized performance.",
    icon: Globe,
    tags: ["Flask", "REST API", "JavaScript", "UI"],
  },
  {
    title: "Cloud-Based CRUD App",
    desc: "Supabase-based real-time application demonstrating 2-tier architecture and API integration.",
    icon: Cloud,
    tags: ["Supabase", "API", "Real-time", "Cloud"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24">
    <div className="container">
      <h2 className="section-title">
        My <span className="gradient-text">Projects</span>
      </h2>
      <p className="section-subtitle">A few highlights from my work</p>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {projects.map((p) => (
          <div
            key={p.title}
            className="glass-card rounded-2xl p-6 flex flex-col gradient-border group"
          >
            <div className="w-12 h-12 rounded-xl mb-5 flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <p.icon size={22} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-bold mb-2">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
