import { ArrowRight, Download } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => (
  <section className="min-h-screen flex items-center pt-20">
    <div className="container grid md:grid-cols-2 gap-12 items-center">
      {/* Left */}
      <div className="order-2 md:order-1">
        <p className="text-sm font-semibold text-primary mb-3 animate-fade-up tracking-wider uppercase">
          Python Full Stack Developer • UI/UX Designer • Cloud Specialist
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading leading-tight mb-6 animate-fade-up-delay-1">
          Building Scalable Web Applications with{" "}
          <span className="gradient-text">Python, Design & Cloud</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed mb-8 animate-fade-up-delay-2 max-w-lg">
          I am a Python Full Stack Developer skilled in Django, Flask, UI/UX
          design, and cloud technologies. I build scalable applications, design
          intuitive interfaces, and integrate modern APIs to deliver efficient,
          high-performance digital solutions.
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
          <a href="#projects" className="btn-primary">
            View Projects <ArrowRight size={16} />
          </a>
          <a href="#resume" className="btn-outline">
            <Download size={16} /> Download Resume
          </a>
        </div>
      </div>

      {/* Right — profile */}
      <div className="order-1 md:order-2 flex justify-center animate-fade-up">
        <div className="relative group">
          <div className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl" style={{ background: "var(--gradient-primary)" }} />
          <img
            src={profileImg}
            alt="Ranjini K — Python Full Stack Developer"
            width={400}
            height={500}
            className="relative rounded-[20px] object-cover object-top w-72 h-80 md:w-80 md:h-96 shadow-xl transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
