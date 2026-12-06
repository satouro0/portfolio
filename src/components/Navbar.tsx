"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { m } from "framer-motion";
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
  const [hovered, setHovered] = useState<string | null>(null);
  const [pill, setPill] = useState({ x: 0, w: 0, show: false });

  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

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

  // Glass pill: follows the hovered link, rests on the active section's link.
  useEffect(() => {
    const target = hovered ?? active;

    const measure = () => {
      const el = linkRefs.current[target];
      if (!el || el.offsetWidth === 0) {
        setPill((p) => (p.show ? { ...p, show: false } : p));
        return;
      }
      setPill((p) =>
        p.show && p.x === el.offsetLeft && p.w === el.offsetWidth
          ? p
          : { x: el.offsetLeft, w: el.offsetWidth, show: true },
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [hovered, active]);

  return (
    <header className={`${navFont.className} fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6`}>
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-3 rounded-full border border-white/[0.14] bg-gradient-to-b from-[#1B2744]/55 to-[#0B1220]/45 py-2.5 pl-5 pr-2.5 shadow-[0_0_30px_-4px_rgba(255,107,44,0.28),0_10px_40px_-8px_rgba(255,107,44,0.28),0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl backdrop-saturate-150 sm:pl-6"
        >
          <a href="#top" className="flex min-w-0 items-center gap-2 text-[14px] font-medium tracking-wide text-[#F8FAFC]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF6B2C] shadow-[0_0_10px_2px_rgba(255,107,44,0.8)]" />
            <span className="max-w-[32vw] truncate sm:max-w-none">{profile.handle}</span>
          </a>

          <ul
            ref={listRef}
            onMouseLeave={() => setHovered(null)}
            className="relative hidden items-center md:flex"
          >
            {/* gliding glass pill */}
            <m.span
              aria-hidden
              initial={false}
              animate={{ x: pill.x, width: pill.w, opacity: pill.show ? 1 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-white/20 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.25)] backdrop-blur-md"
            />
            {LINKS.map((l) => {
              const isHovered = hovered === l.id;
              const color = hovered
                ? isHovered
                  ? "text-[#F8FAFC]"
                  : "text-[#94A3B8]"
                : active === l.id
                  ? "text-[#FF6B2C]"
                  : "text-[#94A3B8]";
              return (
                <li key={l.id}>
                  <a
                    ref={(el) => {
                      linkRefs.current[l.id] = el;
                    }}
                    href={`#${l.id}`}
                    onMouseEnter={() => setHovered(l.id)}
                    onFocus={() => setHovered(l.id)}
                    onBlur={() => setHovered(null)}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[14px] font-medium tracking-wide outline-none transition-[color,transform] duration-300 motion-reduce:transition-none lg:px-5 ${color} ${
                      isHovered ? "-translate-y-px" : ""
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href="#contact"
              className="group relative inline-flex h-10 items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A4C] px-4 text-[14px] font-semibold tracking-wide text-[#0B1220] shadow-[0_0_22px_rgba(255,107,44,0.5),0_6px_22px_-4px_rgba(255,107,44,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(255,107,44,0.75),0_10px_28px_-4px_rgba(255,107,44,0.85),inset_0_1px_0_rgba(255,255,255,0.4)] focus-visible:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5"
            >
              {/* light sweep */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:translate-x-[350%] group-hover:transition-transform group-hover:duration-700 motion-reduce:hidden"
              />
              <span className="relative z-10">Get In Touch</span>
              <span
                aria-hidden
                className="relative z-10 inline-flex max-w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:ml-1.5 group-hover:max-w-4 group-hover:opacity-100 group-focus-visible:ml-1.5 group-focus-visible:max-w-4 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.5}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px"
                />
              </span>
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
            className="fade-in mt-2 rounded-3xl border border-white/[0.14] bg-gradient-to-b from-[#1B2744]/60 to-[#0B1220]/55 p-2 shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
          >
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-lg font-medium tracking-wide ${
                    active === l.id ? "bg-[#FF6B2C]/10 text-[#FF6B2C]" : "text-[#94A3B8]".replace("#94A3B8", "F8FAFC")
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
