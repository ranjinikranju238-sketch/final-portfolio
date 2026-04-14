import { ExternalLink, Star, Flame } from "lucide-react";

const certs = [
  {
    title: "Python Full Stack Development",
    platform: "Coursera",
    year: "2026",
    skills: ["Python", "Django", "Flask", "REST APIs"],
    tag: "Completed",
    tagIcon: Star,
    color: "hsl(221, 83%, 53%)",
    url: "https://www.coursera.org/professional-certificates/python-fullstack",
    btnLabel: "View Certificate",
  },
  {
    title: "AWS Cloud Practitioner",
    platform: "AWS",
    year: "In Progress",
    skills: ["Cloud", "Deployment", "Security"],
    tag: "High Demand",
    tagIcon: Flame,
    color: "hsl(25, 95%, 53%)",
    url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
    btnLabel: "View Details",
  },
  {
    title: "Google UI/UX Design",
    platform: "Google (Coursera)",
    year: "",
    skills: ["Figma", "UX Research", "Prototyping"],
    tag: "High Demand",
    tagIcon: Flame,
    color: "hsl(262, 83%, 58%)",
    url: "https://www.coursera.org/professional-certificates/google-ux-design",
    btnLabel: "View Certificate",
  },
  {
    title: "REST API Development",
    platform: "Udemy",
    year: "",
    skills: ["API Design", "Flask", "JSON"],
    tag: "Completed",
    tagIcon: Star,
    color: "hsl(142, 71%, 45%)",
    url: "https://www.udemy.com/course/rest-api-flask-and-python/",
    btnLabel: "View Course",
  },
];

const CertificationsSection = () => (
  <section id="certifications" className="py-24 bg-muted/40">
    <div className="container">
      <h2 className="section-title">
        <span className="gradient-text">Certifications</span>
      </h2>
      <p className="section-subtitle">Professional credentials and badges</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {certs.map((c) => (
          <div
            key={c.title}
            className="glass-card rounded-2xl p-6 flex flex-col gradient-border group"
          >
            {/* Color accent bar */}
            <div className="h-1.5 w-12 rounded-full mb-5" style={{ background: c.color }} />

            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-3 px-2.5 py-1 rounded-full w-fit"
              style={{ background: `${c.color}18`, color: c.color }}
            >
              <c.tagIcon size={12} /> {c.tag}
            </span>

            <h3 className="font-bold mb-1 leading-snug">{c.title}</h3>
            <p className="text-xs text-muted-foreground mb-1">{c.platform}{c.year ? ` • ${c.year}` : ""}</p>

            <div className="flex flex-wrap gap-1.5 mt-3 mb-5 flex-1">
              {c.skills.map((s) => (
                <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  {s}
                </span>
              ))}
            </div>

            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mt-auto"
            >
              {c.btnLabel} <ExternalLink size={12} />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
