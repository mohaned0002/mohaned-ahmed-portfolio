import { skills } from "../data/portfolio";

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-mono text-slate-200 min-w-[130px]">{name}</span>
      <div className="flex-1 h-1.5 bg-primary/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${level}%`,
            background: "linear-gradient(90deg, #64dcb4, #38bdf8)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
        Technical Stack
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
        Skills & Tools
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xs font-mono text-primary uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-8 h-px bg-primary/30" />
            Languages
          </h3>
          <div className="space-y-3.5">
            {skills.languages.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-mono text-primary uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-8 h-px bg-primary/30" />
            Frameworks
          </h3>
          <div className="space-y-3.5">
            {skills.frameworks.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-mono text-primary uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-8 h-px bg-primary/30" />
            Tools
          </h3>
          <div className="space-y-3.5">
            {skills.tools.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
