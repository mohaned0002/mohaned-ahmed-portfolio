import { activities, education } from "../data/portfolio";
import { GraduationCap, Award, BookOpen, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
        Background
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
        Education & Academics
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {education.map((edu, i) => (
          <div
            key={i}
            className="bg-dark-800/50 border border-primary/10 rounded-2xl p-7 hover:border-primary/25 transition-colors"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100 leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{edu.school}</p>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-3">
                <Award size={15} className="text-primary" />
                <span className="text-sm text-slate-300">
                  GPA: <span className="font-mono font-semibold text-primary">{edu.gpa}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen size={15} className="text-slate-500" />
                <span className="text-sm text-slate-400">{edu.credits}</span>
              </div>
              <p className="text-sm text-slate-500">{edu.graduation}</p>
              {edu.note && (
                <p className="text-xs text-primary/70 font-mono">{edu.note}</p>
              )}
            </div>

            {edu.coursework.length > 0 && (
              <div>
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="text-xs text-slate-400 border border-slate-700 px-2.5 py-1 rounded-md font-mono"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-14">
        <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
          Activities / Honors
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((activity, i) => (
            <div
              key={i}
              className="bg-dark-800/50 border border-primary/10 rounded-2xl p-7 hover:border-primary/25 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <HeartHandshake size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {activity.role}
                    </h3>
                    <p className="text-sm text-primary/80 font-mono">
                      {activity.organization}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 font-mono">
                  {activity.date}
                </p>
              </div>

              <div className="space-y-2.5 ml-0 sm:ml-[60px]">
                {activity.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3">
                    <span className="text-primary mt-1.5 text-xs">▸</span>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
