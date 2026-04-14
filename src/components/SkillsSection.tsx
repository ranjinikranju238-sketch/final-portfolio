import {
  Code2, FileJson, Database, GitBranch, Figma, Server, Layers, Braces, LayoutGrid, Cpu, Globe, Terminal, Box, Workflow,
} from "lucide-react";

const skills = [
  { name: "Python", icon: Terminal },
  { name: "JavaScript", icon: Braces },
  { name: "Django", icon: Server },
  { name: "Flask", icon: Code2 },
  { name: "MySQL", icon: Database },
  { name: "SQLite", icon: Database },
  { name: "Supabase", icon: Layers },
  { name: "REST APIs", icon: FileJson },
  { name: "Figma", icon: Figma },
  { name: "Git", icon: GitBranch },
  { name: "UI/UX", icon: LayoutGrid },
  { name: "OOP", icon: Box },
  { name: "Data Structures", icon: Cpu },
  { name: "CRUD", icon: Workflow },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 bg-muted/40">
    <div className="container">
      <h2 className="section-title">
        My <span className="gradient-text">Skills</span>
      </h2>
      <p className="section-subtitle">Technologies I work with</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
        {skills.map((s) => (
          <div
            key={s.name}
            className="glass-card rounded-2xl p-4 flex flex-col items-center gap-3 gradient-border cursor-default"
          >
            <s.icon size={28} className="text-primary" />
            <span className="text-xs font-semibold">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
