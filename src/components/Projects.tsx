import { projects } from "../data/portfolio";
import { ExternalLink, FileText, Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
        Featured Work
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
        Projects
      </h2>

      <div className="space-y-8">
        {/* Featured project with image */}
        {projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <div
              key={i}
              className="grid lg:grid-cols-[1.35fr_0.85fr] bg-dark-800/50 border border-primary/15 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-400"
            >
              <div className="p-7 lg:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                    FEATURED
                  </span>
                  <h3 className="text-xl font-bold text-slate-100">{p.title}</h3>
                </div>
                <p className="text-slate-400 leading-relaxed text-sm mb-5 max-w-3xl">
                  {p.description}
                </p>
                <div className="mb-4">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                    Role:{" "}
                  </span>
                  <span className="text-sm font-mono text-slate-300">
                    {p.role}
                  </span>
                </div>
                <div className="space-y-1.5 mb-5">
                  {p.highlights.map((h, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <span className="text-primary text-sm mt-0.5">›</span>
                      <span className="text-sm text-slate-400">{h}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs text-primary border border-primary/20 px-2.5 py-1 rounded-full font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-dark-900 px-5 py-2.5 rounded-lg font-mono font-semibold text-sm hover:scale-[1.03] transition-transform"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-primary/30 text-primary px-5 py-2.5 rounded-lg font-mono font-semibold text-sm hover:bg-primary/10 transition-colors"
                    >
                      <Github size={14} /> Repository
                    </a>
                  )}
                  {p.reportUrl && (
                    <a
                      href={p.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 px-5 py-2.5 rounded-lg font-mono font-semibold text-sm hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      <FileText size={14} /> Report
                    </a>
                  )}
                </div>
              </div>
              {p.image && (
                <div className="relative min-h-[320px] lg:min-h-full bg-dark-900 border-t lg:border-l lg:border-t-0 border-primary/10">
                  <img
                    src={p.image}
                    alt={`${p.title} showcase display`}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-dark-900/10 to-transparent" />
                  <div className="absolute left-5 right-5 bottom-5">
                    <span className="inline-flex max-w-full font-mono text-xs text-primary bg-dark-900/85 backdrop-blur px-3 py-1.5 rounded-lg border border-primary/15">
                      UofL Engineering Design & Innovation Showcase
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((p, i) => (
              <div
                key={i}
                className="bg-dark-800/50 border border-primary/10 rounded-2xl p-7 hover:border-primary/25 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-slate-100">{p.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {p.description}
                </p>
                <div className="mb-3">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                    Role:{" "}
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    {p.role}
                  </span>
                </div>
                <div className="space-y-1 mb-4">
                  {p.highlights.map((h, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <span className="text-primary text-sm mt-0.5">›</span>
                      <span className="text-xs text-slate-400">{h}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs text-primary border border-primary/20 px-2 py-0.5 rounded-full font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(p.liveUrl || p.repoUrl || p.reportUrl) && (
                  <div className="flex gap-3">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary text-xs font-mono hover:underline"
                      >
                        <ExternalLink size={12} /> Live Demo
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-400 text-xs font-mono hover:text-primary hover:underline"
                      >
                        <Github size={12} /> Repository
                      </a>
                    )}
                    {p.reportUrl && (
                      <a
                        href={p.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-400 text-xs font-mono hover:text-primary hover:underline"
                      >
                        <FileText size={12} /> Report
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
