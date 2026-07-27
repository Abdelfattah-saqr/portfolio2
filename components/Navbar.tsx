"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-3 sm:mx-6 lg:mx-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-cyan-500/20 bg-slate-950/80 px-4 py-3 shadow-[0_10px_40px_rgba(2,6,23,0.45)] backdrop-blur-xl">
        <a href="#hero" className="flex items-center gap-3 text-sm font-semibold tracking-[0.25em] text-cyan-300">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/10 text-base text-white">
            AS
          </span>
          <span className="hidden sm:inline">Abdel Fattah</span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-cyan-300 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ONLINE
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="text-sm text-slate-300 transition hover:text-cyan-300">
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="/Abdel-Fattah-CV.pdf"
          download
          className="hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20 md:block"
        >
          Download CV
        </a>

        <button className="rounded-full border border-cyan-500/20 p-2 text-white md:hidden" onClick={() => setOpen((prev) => !prev)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="mt-2 rounded-2xl border border-cyan-500/20 bg-slate-950/90 p-2 shadow-xl backdrop-blur md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-sky-500/10 hover:text-sky-300"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}