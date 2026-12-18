"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText, MessageSquare, Users } from "lucide-react";
import { toefl } from "@/data/toefl";
import { EASE, reveal } from "@/lib/motion";
import { useRunWhenVisible } from "@/lib/useRunWhenVisible";
import { RevealLines } from "./RevealText";
import ReportLightbox from "./ReportLightbox";

const SKILL: Record<string, { color: string; glow: string }> = {
  Reading: { color: "#FFFFFF", glow: "hover:shadow-[0_0_44px_-14px_rgba(255,255,255,0.38)]" },
  Listening: { color: "#D9D9D9", glow: "hover:shadow-[0_0_44px_-14px_rgba(217,217,217,0.38)]" },
  Writing: { color: "#6B6B6B", glow: "hover:shadow-[0_0_44px_-14px_rgba(255,255,255,0.38)]" },
  Speaking: { color: "#A6A6A6", glow: "hover:shadow-[0_0_44px_-14px_rgba(166,166,166,0.38)]" },
};
const SKILL_FALLBACK = { color: "#FFFFFF", glow: "hover:shadow-[0_0_44px_-14px_rgba(255,255,255,0.38)]" };

const TAKEAWAYS = [
  {
    icon: FileText,
    color: "#FFFFFF",
    glow: "hover:shadow-[0_0_44px_-14px_rgba(255,255,255,0.38)]",
    title: "Document",
    text: "I read technical documentation and write clear READMEs, commit messages and specs in English.",
  },
  {
    icon: Users,
    color: "#D9D9D9",
    glow: "hover:shadow-[0_0_44px_-14px_rgba(217,217,217,0.38)]",
    title: "Collaborate",
    text: "B2 means I can follow technical discussions and work with international teams day to day.",
  },
  {
    icon: MessageSquare,
    color: "#D9D9D9",
    glow: "hover:shadow-[0_0_44px_-14px_rgba(217,217,217,0.38)]",
    title: "Communicate",
    text: "Listening and writing are my strongest sections at 5.0, and I am still improving.",
  },
];

const glass = "border border-white/15 bg-white/[0.06] md:bg-white/[0.05] md:backdrop-blur-xl";
// floating labels that sit on top of the white score-report image need a solid dark backing
const chip = "border border-white/25 bg-[#0B0B0B]/90 backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(0,0,0,0.6)]";

function Ring({ value, color }: { value: number; color: string }) {
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" className="-rotate-90" aria-hidden>
      <circle cx="38" cy="38" r="30" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="7" />
      <m.circle
        cx="38"
        cy="38"
        r="30"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: value, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.1, ease: EASE }}
      />
    </svg>
  );
}

function PortraitComposition({ sectionRef, onOpen }: { sectionRef: React.RefObject<HTMLElement | null>; onOpen: () => void }) {
  const report = {
    src: "/images/toefl-score-report.webp",
    alt: "TOEFL iBT Test Taker Score Report, April 18, 2026: overall 4.5 of 6 (90 of 120, CEFR B2), Reading 4.0, Listening 5.0, Writing 5.0, Speaking 4.5",
  };
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [38, -38]);
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [0, 0, 0] : [-6, 0, 6]);
  const yFront = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-22, 22]);

  return (
    <div className="group relative mx-auto w-[min(80vw,380px)] pb-6 lg:mx-0 lg:ml-auto">
      <div className="relative aspect-[12/13]">
        <svg
          aria-hidden
          viewBox="0 0 200 200"
          className="a-spin-slow absolute -right-10 -top-10 h-36 w-36 text-white/25 sm:-right-14 sm:-top-12 sm:h-44 sm:w-44"
        >
          <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 9" strokeLinecap="round" />
          <circle cx="100" cy="4" r="5" fill="#FFFFFF" />
        </svg>

        <m.div style={{ y: yBack }} className="absolute inset-0">
          <div className="absolute inset-0 -translate-x-4 translate-y-5 rounded-[28px] bg-gradient-to-b from-[#FFFFFF]/50 via-[#D9D9D9]/20 to-transparent sm:-translate-x-6 sm:translate-y-6" />
          <div className="absolute inset-0 translate-x-4 -translate-y-3 rounded-[28px] border border-white/20 sm:translate-x-6" />
        </m.div>

        <m.div style={{ y: yFront, rotate: tilt }} className="absolute inset-0">
          <div className="relative h-full w-full overflow-hidden rounded-[28px] p-[3px] shadow-[0_0_0_0_rgba(255,255,255,0)] transition-shadow duration-700 group-hover:shadow-[0_0_80px_-8px_rgba(255,255,255,0.3)]">
            <m.div
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: "-60px" }}
              className="relative h-full w-full"
            >
            <m.div
              aria-hidden
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
              transition={{ duration: 0.6, ease: EASE }}
              className="a-spin absolute left-1/2 top-1/2 aspect-square w-[185%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background: "conic-gradient(from 0deg, #FFFFFF, #D9D9D9, #6B6B6B, #D9D9D9, #FFFFFF)",
                transformOrigin: "50% 50%",
              }}
            />
            <m.div
              variants={{
                hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                shown: { clipPath: "inset(0% 0% 0% 0%)" },
              }}
              transition={{ duration: 1.1, ease: EASE }}
              className="relative h-full w-full overflow-hidden rounded-[25px] bg-[#1A1A1A]"
            >
              <button type="button" onClick={onOpen} aria-label="View the TOEFL score report full size" className="block h-full w-full cursor-zoom-in">
                <Image src={report.src} alt={report.alt} fill unoptimized sizes="(min-width: 1024px) 420px, 80vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </button>
              <m.span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-[#FFFFFF]/30 to-transparent"
                variants={{ hidden: { top: "-25%" }, shown: { top: "115%" } }}
                transition={{ duration: 1.8, delay: 0.9, ease: EASE }}
              />
            </m.div>
            </m.div>
          </div>
        </m.div>

        <m.div style={{ y: yFront }} className="pointer-events-none absolute inset-0">
          <div className="a-float absolute -left-3 top-[20%] sm:-left-8" style={{ animationDelay: "0s" }}>
            <span className={`f-mono flex items-center gap-2 rounded-full ${chip} px-3.5 py-2 text-[11px] text-[#FFFFFF]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
              {toefl.test}
            </span>
          </div>
          <div className="a-float absolute -right-3 top-[52%] sm:-right-8" style={{ animationDelay: "-2.4s" }}>
            <span className={`f-display flex items-center gap-2 rounded-2xl ${chip} px-4 py-2.5 text-sm font-bold text-[#FFFFFF]`}>
              <span className="text-grad text-xl">{toefl.overall.cefr}</span>
              <span className="f-mono text-[10px] font-normal text-[#D9D9D9]">CEFR</span>
            </span>
          </div>
          <div className="a-float absolute -left-2 bottom-[8%] sm:-left-6" style={{ animationDelay: "-4.6s" }}>
            <span className={`f-mono flex items-center gap-2 rounded-full ${chip} px-3.5 py-2 text-[11px] text-[#FFFFFF]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9D9D9]" />
              Listening {toefl.sections.find((s) => s.label === "Listening")?.score.toFixed(1)}
            </span>
          </div>
        </m.div>
      </div>
    </div>
  );
}

export default function ToeflSection() {
  const { overall, sections, max } = toefl;
  const [visibleRef, running] = useRunWhenVisible<HTMLDivElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <section ref={sectionRef} id="english" className="relative px-3 py-20 sm:px-6 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/40 to-transparent" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(255,255,255,0.06),transparent)]"
      />

      <div
        ref={visibleRef}
        data-run={running}
        className="vivid relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0B0B] sm:rounded-[36px]"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div
            className="a-drift absolute -left-[15%] -top-[25%] h-[75%] w-[65%]"
            style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.17), transparent)" }}
          />
          <div
            className="a-drift absolute -right-[10%] top-[5%] h-[65%] w-[55%]"
            style={{ background: "radial-gradient(closest-side, rgba(217,217,217,0.16), transparent)", animationDelay: "-6s" }}
          />
          <div
            className="a-drift absolute -bottom-[25%] left-[25%] h-[70%] w-[60%]"
            style={{ background: "radial-gradient(closest-side, rgba(217,217,217,0.13), transparent)", animationDelay: "-11s" }}
          />
          <div
            className="a-drift absolute -bottom-[15%] -right-[10%] h-[55%] w-[40%]"
            style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.08), transparent)", animationDelay: "-3s" }}
          />
          <div className="grid-bg absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_30%,#000,transparent_75%)]" />
        </div>

        <div className="relative grid gap-14 p-5 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
          <div className="min-w-0 lg:col-span-7">
            <m.p {...reveal} className={`f-mono inline-flex max-w-full items-center gap-2 rounded-full ${glass} px-4 py-2 text-[11px] text-[#FFFFFF]`}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]" />
              <span className="truncate">04 / english &amp; international testing</span>
            </m.p>

            <h2 className="f-display mt-6 text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold leading-[0.95] tracking-tight">
              <span className="block">
                <RevealLines lines={["Working in English,"]} inView />
              </span>
              <span className="block">
                <RevealLines lines={["officially tested."]} inView delay={0.1} lineClassName="text-grad" />
              </span>
            </h2>

            <m.div {...reveal} className="mt-10 rounded-[28px] bg-gradient-to-br from-white/35 via-white/5 to-[#6B6B6B]/30 p-px">
              <div className={`flex flex-col gap-6 rounded-[27px] bg-[#1A1A1A]/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 md:backdrop-blur-xl`}>
                <div className="min-w-0">
                  <p className="f-mono text-[11px] leading-relaxed text-[#D9D9D9]">
                    {toefl.test} · test date {toefl.date}
                  </p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="f-display text-grad text-[clamp(4.5rem,15vw,8rem)] font-extrabold leading-[0.85] tracking-tighter">
                      {overall.score.toFixed(1)}
                    </span>
                    <span className="f-display pb-2 text-2xl font-bold text-[#A6A6A6] sm:text-3xl">/ {overall.max}</span>
                  </div>
                </div>
                <div className="f-mono flex flex-wrap gap-2 text-[11px] sm:flex-col sm:items-end">
                  <span className="rounded-full bg-gradient-to-r from-[#FFFFFF] to-[#D9D9D9] px-4 py-1.5 font-semibold text-[#0B0B0B]">
                    CEFR {overall.cefr}
                  </span>
                  <span className="rounded-full border border-white/20 px-4 py-1.5 text-[#FFFFFF]">
                    {overall.total} / {overall.totalMax} total
                  </span>
                </div>
              </div>
            </m.div>

            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {sections.map((s, i) => {
                const { color, glow } = SKILL[s.label] ?? SKILL_FALLBACK;
                return (
                  <m.li
                    key={s.label}
                    {...reveal}
                    transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
                    className={`min-w-0 rounded-3xl ${glass} p-4 text-center transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-white/30 ${glow} sm:p-5`}
                  >
                    <div className="relative mx-auto grid h-[76px] w-[76px] place-items-center">
                      <Ring value={s.score / max} color={color} />
                      <span className="f-display absolute text-xl font-extrabold">{s.score.toFixed(1)}</span>
                    </div>
                    <p className="f-mono mt-3 flex items-center justify-center gap-2 text-[11px] text-[#FFFFFF]">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                      {s.label}
                    </p>
                    <p className="f-mono mt-1 text-[10px] text-[#A6A6A6]">of {max}</p>
                  </m.li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <PortraitComposition sectionRef={sectionRef} onOpen={() => setOpen(true)} />
          </div>

          <ul className="grid gap-4 lg:col-span-12 sm:grid-cols-3">
            {TAKEAWAYS.map((t, i) => (
              <m.li
                key={t.title}
                {...reveal}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                className={`relative overflow-hidden rounded-3xl ${glass} p-6 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-white/30 ${t.glow} sm:p-7`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${t.color}, transparent)` }} />
                <span
                  className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15"
                  style={{ background: `color-mix(in srgb, ${t.color} 18%, transparent)`, color: t.color }}
                >
                  <t.icon size={20} />
                </span>
                <h3 className="f-display mt-5 text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#D9D9D9]">{t.text}</p>
              </m.li>
            ))}
          </ul>

          <div className="f-mono flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] leading-relaxed text-[#A6A6A6] lg:col-span-12">
            <span>Official TOEFL iBT Test Taker Score Report · MyBest scores match this test date.</span>
            {toefl.reportUrl && (
              <button type="button" onClick={() => setOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#FFFFFF] transition-opacity hover:opacity-80">
                View score report <ArrowUpRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
      <ReportLightbox open={open} onClose={() => setOpen(false)} src="/images/toefl-score-report.webp" alt="TOEFL iBT score report" />
    </section>
  );
}
