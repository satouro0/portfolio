"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/projects";

function MarqueeRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-run={running} className="marquee overflow-hidden whitespace-nowrap">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy > 0}>
            {skills.map((s, i) => (
              <span key={s.name} className="flex items-center">
                <span
                  className={`f-display px-5 text-[clamp(2.5rem,8vw,7rem)] font-extrabold leading-[1.1] tracking-tight sm:px-6 ${
                    i % 2 === 1
                      ? "text-transparent [-webkit-text-stroke:1px_rgba(248,250,252,0.5)]"
                      : "text-[#F8FAFC]"
                  }`}
                >
                  {s.name}
                </span>
                <span className="text-3xl text-[#FF6B2C]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillsMarquee() {
  const [hovered, setHovered] = useState(0);

  return (
    <section id="stack" className="relative overflow-hidden border-y border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <p className="f-mono text-xs text-[#FF6B2C]">02 / stack</p>
      </div>

      <div className="mt-8">
        <MarqueeRow />
      </div>

      <div className="mx-auto mt-16 grid max-w-[1400px] gap-10 px-5 sm:mt-20 sm:px-8 lg:grid-cols-12">
        <ul className="min-w-0 lg:col-span-7">
          {skills.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onClick={() => setHovered(i)}
                className="group flex w-full items-center justify-between gap-6 border-b border-white/10 py-4 text-left"
              >
                <span className="flex min-w-0 items-baseline gap-4">
                  <span className="f-mono shrink-0 text-[11px] text-[#94A3B8]">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`f-display min-w-0 text-xl font-bold transition-colors duration-300 sm:text-3xl ${
                      hovered === i ? "text-[#FF6B2C]" : "text-[#F8FAFC]/80"
                    }`}
                  >
                    {s.name}
                  </span>
                </span>
                <span
                  className={`hidden h-px shrink-0 bg-[#FF6B2C] transition-all duration-300 sm:block ${hovered === i ? "w-16" : "w-0"}`}
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <div className="f-mono rounded-xl border border-white/10 bg-black/40 p-5 text-sm leading-7 sm:p-6">
              <p className="text-[#FF6B2C]">$ about --skill</p>
              <div key={hovered} aria-live="polite" className="fade-in mt-3">
                <p className="text-[#F8FAFC]">{skills[hovered].name}</p>
                <p className="mt-2 text-[#94A3B8]">{skills[hovered].note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
