"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Chakra_Petch } from "next/font/google";
import { profile } from "@/data/projects";

const navFont = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const LINKS = [
  { id: "projects", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "english", label: "English" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = ["top", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${navFont.className} fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6`}>
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-3 rounded-full border border-[#FF6B2C]/25 bg-gradient-to-b from-[#18233D]/95 to-[#0B1220]/95 py-2.5 pl-5 pr-2.5 shadow-[0_0_30px_-4px_rgba(255,107,44,0.3),0_10px_40px_-8px_rgba(255,107,44,0.3),0_8px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:pl-6"
        >
          <a href="#top" className="flex min-w-0 items-center gap-2 text-[14px] font-medium tracking-wide text-[#F8FAFC]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF6B2C] shadow-[0_0_10px_2px_rgba(255,107,44,0.8)]" />
            <span className="max-w-[32vw] truncate sm:max-w-none">{profile.handle}</span>
          </a>

          <ul className="hidden items-center md:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`block rounded-full px-4 py-2 text-[14px] font-medium tracking-wide transition-colors lg:px-5 ${
                    active === l.id ? "bg-[#FF6B2C]/10 text-[#FF6B2C]" : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href="#contact"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A4C] px-4 text-[14px] font-semibold tracking-wide text-[#0B1220] shadow-[0_0_22px_rgba(255,107,44,0.5),0_6px_22px_-4px_rgba(255,107,44,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:brightness-110 sm:px-5 sm:text-[14px]"
            >
              Get In Touch
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-[#F8FAFC] md:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {open && (
          <ul
            id="mobile-menu"
            className="fade-in mt-2 rounded-3xl border border-white/[0.12] bg-gradient-to-b from-[#18233D]/95 to-[#0B1220]/95 p-2 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-lg font-medium tracking-wide ${
                    active === l.id ? "bg-[#FF6B2C]/10 text-[#FF6B2C]" : "text-[#F8FAFC]"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}