import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24">
    <div className="container max-w-3xl">
      <h2 className="section-title">
        Let's Build Something <span className="gradient-text">Impactful</span>
      </h2>
      <p className="section-subtitle">
        I am open to internships, freelance work, and collaborations.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <a href="mailto:ranjinikranju238@gmail.com" className="glass-card rounded-2xl p-5 flex items-center gap-4 gradient-border">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
            <Mail size={18} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Email</p>
            <p className="text-sm font-semibold">ranjinikranju238@gmail.com</p>
          </div>
        </a>

        <a href="tel:8722811922" className="glass-card rounded-2xl p-5 flex items-center gap-4 gradient-border">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
            <Phone size={18} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Phone</p>
            <p className="text-sm font-semibold">8722811922</p>
          </div>
        </a>

        <a href="https://github.com/ranjinikranju238-sketch" target="_blank" rel="noopener noreferrer" className="glass-card rounded-2xl p-5 flex items-center gap-4 gradient-border">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
            <Github size={18} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">GitHub</p>
            <p className="text-sm font-semibold">ranjinikranju238-sketch</p>
          </div>
        </a>

        <a href="https://www.linkedin.com/in/ranjini-k-4910363a0" target="_blank" rel="noopener noreferrer" className="glass-card rounded-2xl p-5 flex items-center gap-4 gradient-border">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
            <Linkedin size={18} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">LinkedIn</p>
            <p className="text-sm font-semibold">Ranjini K</p>
          </div>
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
