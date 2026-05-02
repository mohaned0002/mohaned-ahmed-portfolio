export default function Footer() {
  return (
    <footer className="border-t border-primary/5 py-6 px-6 text-center">
      <p className="text-xs font-mono text-slate-600">
        © {new Date().getFullYear()} Mohaned Ahmed · Portfolio
      </p>
    </footer>
  );
}
