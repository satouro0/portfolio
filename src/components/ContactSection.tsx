"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile, type Social } from "@/data/projects";
import { EASE } from "@/lib/motion";
import { RevealLines } from "./RevealText";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = profile.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  const openSocial = (e: React.MouseEvent<HTMLAnchorElement>, s: Social) => {
    if (!s.deepLink) return;
    e.preventDefault();
    let left = false;
    const onBlur = () => {
      left = true;
    };
    window.addEventListener("blur", onBlur, { once: true });
    window.location.href = s.deepLink;
    setTimeout(() => {
      window.removeEventListener("blur", onBlur);
      if (!left && !document.hidden) window.open(s.href, "_blank", "noopener,noreferrer");
    }, 1200);
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[min(64rem,160vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,255,255,0.06),transparent)]" />
      <div className="relative mx-auto max-w-[1400px]">
        <p className="f-mono text-xs text-[#FFFFFF]">05 / contact</p>
        <h2 className="f-display mt-4 text-[clamp(2.75rem,9.5vw,9rem)] font-extrabold leading-[0.9] tracking-[-0.035em]">
          <RevealLines lines={["Got an idea?", "Let’s ship it."]} inView />
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <span className="f-mono max-w-full break-all rounded-full border border-white/15 px-5 py-3.5 text-sm sm:px-6 sm:py-4">
            {profile.email}
          </span>
          <button
            type="button"
            onClick={copy}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FFFFFF] px-7 py-4 text-sm font-semibold text-[#0B0B0B] transition-opacity hover:opacity-90 sm:w-auto"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {profile.socials.map((s) => (
            <li key={s.label} className="min-w-0 bg-[#0B0B0B]">
              <a
                href={s.href}
                onClick={(e) => openSocial(e, s)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 p-6 transition-colors duration-300 hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF] focus-visible:bg-[#FFFFFF]/10 focus-visible:text-[#FFFFFF] focus-visible:outline-none"
              >
                <span className="min-w-0">
                  <span className="f-display block text-xl font-bold">{s.label}</span>
                  <span className="f-mono block truncate text-[11px] text-[#A6A6A6] transition-colors duration-300 group-hover:text-[#FFFFFF]/80">{s.handle}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="f-mono mt-20 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#A6A6A6]">
          <span>
            © 2027 {profile.name}
          </span>
          <span>
            {profile.city}, {profile.country} · {profile.timezone}
          </span>
          <a href="#top" className="transition-colors hover:text-[#FFFFFF]">
            Back to top ↑
          </a>
        </footer>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[95] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2">
        <AnimatePresence>
          {copied && (
            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="f-mono flex items-center gap-2 rounded-full border border-[#FFFFFF]/50 bg-[#0B0B0B]/95 px-5 py-3 text-xs text-[#FFFFFF]"
            >
              <Check size={14} /> Email copied to clipboard
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
