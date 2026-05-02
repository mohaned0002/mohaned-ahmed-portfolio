import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["home", "about", "experience", "projects", "skills", "contact"];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/85 backdrop-blur-xl border-b border-primary/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center h-16 px-6">
        <a href="#home" className="font-mono font-bold text-lg text-primary tracking-tight">
          {"<MA />"}
        </a>

        {/* Desktop */}
        <div className="hidden md:flex gap-1">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              className={`text-xs font-mono uppercase tracking-widest px-3 py-2 rounded-lg transition-all duration-300 ${
                active === l
                  ? "text-primary bg-primary/10"
                  : "text-slate-400 hover:text-primary"
              }`}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-400 hover:text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-900/95 backdrop-blur-xl border-t border-primary/10 px-6 pb-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setMenuOpen(false)}
              className={`block text-sm font-mono uppercase tracking-widest py-3 border-b border-slate-800 transition-colors ${
                active === l ? "text-primary" : "text-slate-400"
              }`}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
