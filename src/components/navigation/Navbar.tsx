"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import ScrollLink from "@/components/ui/ScrollLink";
import { personal } from "@/data/personal";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // highlight the section currently in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="intro-hide fixed inset-x-0 top-0 z-30">
      <div className="wrap mt-3 flex items-center justify-between rounded-full border border-white/80 bg-white/55 px-5 py-2.5 shadow-[0_10px_40px_-24px_rgba(38,59,80,0.5)] backdrop-blur-xl">
        <ScrollLink to="top" className="text-sm font-semibold tracking-[0.28em]" aria-label="Ashna Faisal, back to top">
          AF<span className="text-cyan">.</span>
        </ScrollLink>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <ScrollLink
              key={l.id}
              to={l.id}
              aria-current={active === l.id ? "true" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === l.id ? "bg-navy text-white" : "text-muted hover:text-navy"
              }`}
            >
              {l.label}
            </ScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={personal.cv} download className="btn btn-ghost hidden !px-4 !py-2 !text-[0.7rem] sm:inline-flex">
            <Download size={14} aria-hidden /> CV
          </a>
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="glass wrap mt-2 flex flex-col p-2 md:hidden">
          {links.map((l) => (
            <ScrollLink key={l.id} to={l.id} onNavigate={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base hover:bg-white/70">
              {l.label}
            </ScrollLink>
          ))}
          <a href={personal.cv} download onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-semibold hover:bg-white/70">
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
