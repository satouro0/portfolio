"use client";

import Image from "next/image";
import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/projects";
import { heroPhotos } from "@/data/photos";
import { EASE } from "@/lib/motion";
import { RevealLines } from "./RevealText";

const CHIPS = [
  { label: "Python", pos: "-left-3 top-[16%]" },
  { label: "Django", pos: "-right-3 top-[42%]" },
  { label: "Next.js", pos: "-left-3 bottom-[16%]" },
];

function useHeratClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kabul",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = new Date();
      setTime(fmt.format(now));
      id = setTimeout(tick, (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50);
    };
    tick();
    return () => clearTimeout(id);
  }, []);
  return time;
}

function Portrait() {
  const [active, setActive] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const photo = heroPhotos[active];

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="mx-auto w-[min(78vw,380px)]">
      <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative aspect-[3/4]" style={{ perspective: 1100 }}>
        <m.div className="relative h-full w-full" style={{ rotateX, rotateY }}>
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-[#FFFFFF]/40" />
          <div className="absolute inset-0 -translate-x-2 -translate-y-2 rounded-[28px] border border-white/10" />

          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/15 bg-[#1A1A1A] shadow-[0_0_70px_-12px_rgba(255,255,255,0.2)]"
          >
            <AnimatePresence initial={false}>
              <m.div
                key={photo.src}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={active === 0}
                  sizes="(min-width: 1024px) 380px, 80vw"
                  className="object-cover object-top"
                  style={{ objectPosition: photo.heroPos }}
                />
              </m.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B0B0B]/80 to-transparent" />
            <span className="f-mono absolute bottom-3 left-4 text-[10px] text-[#FFFFFF]/80">
              FIG. 0{active + 1} / {profile.city.toUpperCase()}
            </span>
          </m.div>

          {CHIPS.map((c) => (
            <span
              key={c.label}
              className={`f-mono absolute ${c.pos} rounded-full border border-white/15 bg-[#0B0B0B]/85 px-3 py-1.5 text-[11px] text-[#FFFFFF]`}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
              {c.label}
            </span>
          ))}
        </m.div>
      </div>

      <div className="mt-5 flex justify-center gap-2.5">
        {heroPhotos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1} of ${heroPhotos.length}`}
            aria-pressed={active === i}
            className={`relative h-14 w-11 overflow-hidden rounded-lg border transition-opacity duration-200 ${
              active === i ? "border-[#FFFFFF]" : "border-white/15 opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="44px" className="object-cover object-top" style={{ objectPosition: p.heroPos }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const time = useHeratClock();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_65%_40%,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgba(255,255,255,0.1),transparent)]" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="f-mono inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-[#FFFFFF]/25 bg-white/[0.03] px-3 py-2 text-[11px] text-[#A6A6A6] shadow-[0_0_20px_-6px_rgba(255,255,255,0.25)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
            <span className="text-[#FFFFFF]">~/{profile.city.toLowerCase()}</span>
            <span>$ status --available</span>
            <span className="text-[#FFFFFF]">{time}</span>
            <span>{profile.timezone}</span>
          </m.div>

          <h1 className="f-display mt-7 text-[clamp(2.25rem,8.4vw,7.6rem)] font-extrabold leading-[0.94] tracking-[-0.035em] sm:mt-8">
            <RevealLines lines={["Full-stack", "web apps built", "to scale."]} delay={0.1} />
          </h1>

          <m.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
            className="mt-7 max-w-lg text-base leading-relaxed text-[#D9D9D9] sm:mt-8 sm:text-lg"
          >
            I&apos;m {profile.name}, a {profile.age}-year-old {profile.role.toLowerCase()} working with Python, Django
            and Next.js, with front-end web dev as my happy place. I turn coffee, curiosity and a few thousand lines of
            code into websites that feel as good as they look. ✨
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-5"
          >
            <a
              href="#projects"
              className="group flex items-center gap-2.5 rounded-full bg-[#FFFFFF] py-3.5 pl-6 pr-4 text-[14px] font-semibold text-[#0B0B0B] sm:gap-3 sm:py-4 sm:pl-7 sm:pr-5 sm:text-[15px]"
            >
              View projects
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0B0B0B] text-[#FFFFFF] transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown size={15} />
              </span>
            </a>
            <a
              href="#contact"
              className="block rounded-full border border-white/15 px-6 py-3.5 text-[14px] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF] sm:px-7 sm:py-4 sm:text-[15px]"
            >
              Get in touch
            </a>
          </m.div>
        </div>

        <div className="lg:col-span-5">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
