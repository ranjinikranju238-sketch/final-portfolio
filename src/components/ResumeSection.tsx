import { Download } from "lucide-react";

const ResumeSection = () => (
  <section id="resume" className="py-24 bg-muted/40">
    <div className="container max-w-2xl text-center">
      <h2 className="section-title">
        <span className="gradient-text">Resume</span>
      </h2>
      <p className="text-muted-foreground leading-relaxed mb-8">
        Download my resume to explore my skills, projects, and experience in
        Python full stack development, UI/UX design, and cloud computing.
      </p>
      <a href="#" className="btn-primary">
        <Download size={18} /> Download Resume
      </a>
    </div>
  </section>
);

export default ResumeSection;
