import { profile } from "../data/portfolio";
import { Mail, Github, Linkedin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-center">
      <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
        Get In Touch
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">
        Let's Connect
      </h2>
      <p className="text-slate-400 text-base max-w-lg mx-auto leading-relaxed mb-10">
        I'm a Computer Science & Engineering student at the University of Louisville,
        open to 3 rotations and interested in building practical software, learning from
        real-world projects, and working with teams that care about clean, reliable applications.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 bg-primary text-dark-900 px-6 py-3 rounded-xl font-mono font-semibold text-sm hover:scale-[1.03] transition-transform"
        >
          <Mail size={16} />
          Email Me
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-primary/30 text-primary px-6 py-3 rounded-xl font-mono font-semibold text-sm hover:bg-primary/10 transition-colors"
        >
          <Github size={16} />
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-primary/30 text-primary px-6 py-3 rounded-xl font-mono font-semibold text-sm hover:bg-primary/10 transition-colors"
        >
          <Linkedin size={16} />
          LinkedIn
        </a>
      </div>

      <div className="space-y-2 text-sm text-slate-500 font-mono">
        <div className="flex items-center justify-center gap-2">
          <Mail size={13} />
          <span>{profile.email}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Mail size={13} />
          <span>{profile.schoolEmail}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Phone size={13} />
          <span>{profile.phone}</span>
        </div>
      </div>
    </section>
  );
}
