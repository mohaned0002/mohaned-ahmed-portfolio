import { profile } from "../data/portfolio";
import { Briefcase, ChevronDown, GraduationCap } from "lucide-react";

const affiliations = [
  {
    label: "University of Louisville",
    detail: "Computer Science & Engineering",
    mark: "UofL",
    icon: GraduationCap,
    logo: "/images/uofl-speed-school-logo.png",
  },
  {
    label: "Alexandria University",
    detail: "Computer & Communication Engineering",
    mark: "AU",
    icon: GraduationCap,
    logo: "/images/alexandria-university-logo.jpg",
  },
  {
    label: "TotalEnergies",
    detail: "Software Engineering Intern",
    mark: "TE",
    icon: Briefcase,
    logo: "/images/totalenergies-logo.png",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Grid bg */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(100,220,180,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,220,180,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Orb */}
      <div
        className="pointer-events-none absolute top-[12%] right-[8%] w-[420px] h-[420px] rounded-full hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(100,220,180,0.07) 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite",
        }}
      />

      <div
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24"
        style={{ animation: "fade-up 0.9s ease" }}
      >
        <p className="font-mono text-primary text-sm uppercase tracking-[4px] mb-4">
          Hello, I'm
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight mb-5">
          Mohaned
          <br />
          <span className="text-primary">Ahmed</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed font-light mb-4">
          {profile.tagline}
        </p>
        <p className="text-sm text-slate-500 font-mono mb-8">
          University of Louisville · 4.0 GPA · Open to Summer 2026 Internships
        </p>

        <div className="flex flex-wrap gap-4 mb-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-primary text-dark-900 px-7 py-3.5 rounded-xl font-mono font-semibold text-sm hover:scale-[1.03] transition-transform"
          >
            View Projects <ChevronDown size={16} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 px-7 py-3.5 rounded-xl font-mono font-semibold text-sm hover:border-primary/40 hover:text-primary transition-colors"
          >
            GitHub
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-6xl">
          {affiliations.map(({ label, detail, mark, icon: Icon, logo }) => (
            <div
              key={label}
              className="group flex min-h-[92px] items-center gap-4 border border-primary/10 bg-dark-800/45 px-5 py-4 rounded-xl shadow-[0_18px_45px_rgba(2,6,23,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-dark-800/65"
            >
              <div
                className={`h-14 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                  logo
                    ? "w-[108px] bg-white border-white/20 px-3"
                    : "w-14 bg-primary/10 border-primary/15 group-hover:border-primary/30"
                }`}
              >
                {logo ? (
                  <img
                    src={logo}
                    alt={`${label} logo`}
                    className="max-h-10 w-full object-contain"
                  />
                ) : (
                  <span className="text-primary font-mono font-bold text-sm">
                    {mark}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-slate-100 text-base font-bold leading-tight">
                  <Icon size={16} className="text-primary flex-shrink-0" />
                  <span>{label}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500 leading-snug">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
