import { experience } from "../data/portfolio";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
        Work History
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
        Experience
      </h2>

      <div className="space-y-6">
        {experience.map((exp, i) => (
          <div
            key={i}
            className="bg-dark-800/50 border border-primary/10 rounded-2xl p-7 hover:border-primary/25 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Briefcase size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100">{exp.role}</h3>
                  <p className="text-sm text-primary/80 font-mono">{exp.company}</p>
                </div>
              </div>
              <div className="text-right sm:text-right">
                <p className="text-sm text-slate-400 font-mono">{exp.date}</p>
                <p className="text-xs text-slate-500">{exp.location}</p>
              </div>
            </div>

            <div className="space-y-2.5 mb-5 ml-0 sm:ml-[60px]">
              {exp.bullets.map((b, j) => (
                <div key={j} className="flex items-start gap-3">
                  <span className="text-primary mt-1.5 text-xs">▸</span>
                  <p className="text-sm text-slate-300 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 ml-0 sm:ml-[60px]">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs text-primary border border-primary/20 px-2.5 py-1 rounded-full font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
