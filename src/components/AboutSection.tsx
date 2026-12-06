"use client";

import { m } from "framer-motion";
import { buildNotes, profile } from "@/data/projects";
import { reveal } from "@/lib/motion";
import { RevealLines } from "./RevealText";

export default function AboutSection() {
  const facts = [
    ["Based in", `${profile.city}, ${profile.country}`],
    ["Timezone", `${profile.timezone} (${profile.utcOffset})`],
    ["Age", String(profile.age)],
    ["Focus", "Django + Next.js"],
  ];

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="f-mono text-xs text-[#FF6B2C]">03 / about</p>
            <h2 className="f-display mt-4 text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold leading-[0.95] tracking-tight">
              <RevealLines lines={["Fifteen,", "from Herat,", "shipping code."]} inView />
            </h2>
            <m.dl {...reveal} className="mt-10 border-t border-white/10">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-white/10 py-3.5">
                  <dt className="f-mono shrink-0 text-xs text-[#94A3B8]">{k}</dt>
                  <dd className="min-w-0 text-right text-sm">{v}</dd>
                </div>
              ))}
            </m.dl>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <m.p
            {...reveal}
            className="f-display text-2xl font-semibold leading-[1.25] tracking-tight sm:text-4xl"
          >
            {profile.bio}
          </m.p>

          <h3 className="f-mono mt-16 text-xs text-[#94A3B8] sm:mt-20">How I structure Django + Next.js apps</h3>
          <ol className="mt-6 border-t border-white/10">
            {buildNotes.map((n, i) => (
              <m.li
                key={n.title}
                {...reveal}
                viewport={{ once: true, margin: "-40px" }}
                className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-white/10 py-6 sm:grid-cols-[64px_220px_minmax(0,1fr)] sm:py-7"
              >
                <span className="f-mono pt-1 text-xs text-[#FF6B2C]">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="f-display text-xl font-bold">{n.title}</h4>
                <p className="col-span-2 leading-relaxed text-[#B6C2D6] sm:col-span-1">{n.text}</p>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
