"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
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

// Fine grain used on top of the blur so the glass looks frosted, not just blurred.
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function Frost({ rounded }: { rounded: string }) {
  return (
    <>
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-10 ${rounded} bg-gradient-to-b from-white/[0.14] via-white/[0.04] to-transparent`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-10 ${rounded} opacity-[0.08] mix-blend-overlay`}
        style={{ backgroundImage: NOISE }}
      />
    </>
  );
}

const GLIDE = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] };
const SNAP = {
  x: { duration: 0 },
  y: { duration: 0 },
  width: { duration: 0 },
  height: { duration: 0 },
  opacity: { duration: 0.2 },
};

/**
 * Measures the target item inside a list so a single glass pill can glide to it.
 * The list element must be `position: relative` and items must be its offset children.
 */
function useGlide(target: string | null, enabled: boolean) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [rect, setRect] = useState({ x: 0, y: 0, w: 0, h: 0, show: false, instant: true });

  useEffect(() => {
    if (!enabled) {
      setRect((r) => (r.show ? { ...r, show: false } : r));
      return;
    }
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const el = target ? itemRefs.current[target] : null;
      if (!el || el.offsetWidth === 0) {
        setRect((r) => (r.show ? { ...r, show: false, instant: false } : r));
        return;
      }
      setRect((r) =>
        r.show &&
        r.x === el.offsetLeft &&
        r.y === el.offsetTop &&
        r.w === el.offsetWidth &&
        r.h === el.offsetHeight
          ? r
          : {
              x: el.offsetLeft,
              y: el.offsetTop,
              w: el.offsetWidth,
              h: el.offsetHeight,
              show: true,
              instant: !r.show, // first appearance snaps into place instead of sliding from 0
            },
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    document.fonts?.ready.then(measure);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [target, enabled]);

  return { listRef, itemRefs, rect };
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Navbar() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null); // desktop hover / focus
  const [mHovered, setMHovered] = useState<string | null>(null); // mobile menu hover / touch / focus

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lockUntil = useRef(0); // while a nav click is scrolling, ignore the scroll-spy

  const desk = useGlide(hovered ?? active, true);
  const mob = useGlide(mHovered ?? active, open);

  // Scroll-spy: highlight the section in the middle of the screen.
  useEffect(() => {
    const els = ["top", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting && Date.now() > lockUntil.current) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // The last section can be too short to reach the middle band, so catch the page bottom.
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (Date.now() < lockUntil.current) return;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
        if (atBottom) setActive("contact");
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile menu: Escape closes it (and returns focus), tapping outside closes it,
  // and growing to desktop width closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setMHovered(null);
  }, [open]);

  // Clicking a link: move the pill right away and keep it there while the page scrolls.
  const go = (id: string) => {
    lockUntil.current = Date.now() + 900;
    setActive(id);
    setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`${navFont.className} fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6`}
    >
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Primary"
          className="relative isolate flex items-center justify-between gap-3 rounded-full border border-white/[0.18] bg-[#1A1A1A]/40 py-2.5 pl-5 pr-2.5 shadow-[0_0_30px_-4px_rgba(255,255,255,0.14),0_10px_40px_-8px_rgba(255,255,255,0.14),0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(255,255,255,0.05)] backdrop-blur-3xl backdrop-saturate-[1.8] backdrop-brightness-110 sm:pl-6"
        >
          <Frost rounded="rounded-full" />
          <a
            href="#top"
            onClick={() => go("top")}
            className="flex min-w-0 items-center gap-2 text-[14px] font-medium tracking-wide text-[#FFFFFF]"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_2px_rgba(255,255,255,0.4)]" />
            <span className="max-w-[34vw] truncate sm:max-w-none">{profile.handle}</span>
          </a>

          {/* Desktop links with a gliding glass pill */}
          <ul
            ref={desk.listRef}
            onMouseLeave={() => setHovered(null)}
            className="relative hidden items-center md:flex"
          >
            <m.span
              aria-hidden
              initial={false}
              animate={{ x: desk.rect.x, width: desk.rect.w, opacity: desk.rect.show ? 1 : 0 }}
              transition={desk.rect.instant ? SNAP : GLIDE}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-white/20 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.25)] backdrop-blur-md"
            />
            {LINKS.map((l) => {
              const isHovered = hovered === l.id;
              const color = hovered
                ? isHovered
                  ? "text-[#FFFFFF]"
                  : "text-[#A6A6A6]"
                : active === l.id
                  ? "text-[#FFFFFF]"
                  : "text-[#A6A6A6]";
              return (
                <li key={l.id}>
                  <a
                    ref={(el) => {
                      desk.itemRefs.current[l.id] = el;
                    }}
                    href={`#${l.id}`}
                    onClick={() => go(l.id)}
                    onMouseEnter={() => setHovered(l.id)}
                    onFocus={() => setHovered(l.id)}
                    onBlur={() => setHovered(null)}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[14px] font-medium tracking-wide outline-none transition-[color,transform] duration-200 motion-reduce:transition-none lg:px-5 ${color} ${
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
              onClick={() => go("contact")}
              className="group relative inline-flex h-10 items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#FFFFFF] to-[#D9D9D9] px-4 text-[14px] font-semibold tracking-wide text-[#0B0B0B] shadow-[0_0_22px_rgba(255,255,255,0.25),0_6px_22px_-4px_rgba(255,255,255,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(255,255,255,0.38),0_10px_28px_-4px_rgba(255,255,255,0.42),inset_0_1px_0_rgba(255,255,255,0.4)] focus-visible:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5"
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
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/[0.14] bg-white/[0.06] text-[#FFFFFF] backdrop-blur-md transition-[background-color,transform] duration-200 hover:bg-white/[0.12] active:scale-90 md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={open ? "close" : "menu"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.16 }}
                  className="grid place-items-center"
                >
                  {open ? <X size={16} /> : <Menu size={16} />}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile menu: glass panel, staggered links and the same gliding pill */}
        <AnimatePresence>
          {open && (
            <m.div
              key="mobile-menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="relative isolate mt-2 rounded-3xl border border-white/[0.18] bg-[#1A1A1A]/45 shadow-[0_0_30px_-6px_rgba(255,255,255,0.12),0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-3xl backdrop-saturate-[1.8] backdrop-brightness-110 md:hidden"
            >
              <Frost rounded="rounded-3xl" />
              <m.ul
                ref={mob.listRef}
                variants={listVariants}
                initial="hidden"
                animate="show"
                onPointerLeave={() => setMHovered(null)}
                className="relative p-2"
              >
                <m.span
                  aria-hidden
                  initial={false}
                  animate={{
                    x: mob.rect.x,
                    y: mob.rect.y,
                    width: mob.rect.w,
                    height: mob.rect.h,
                    opacity: mob.rect.show ? 1 : 0,
                  }}
                  transition={mob.rect.instant ? SNAP : GLIDE}
                  className="pointer-events-none absolute left-0 top-0 rounded-2xl border border-white/[0.16] bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_16px_rgba(0,0,0,0.25)] backdrop-blur-md"
                />
                {LINKS.map((l) => {
                  const lit = (mHovered ?? active) === l.id;
                  return (
                    <m.li key={l.id} variants={itemVariants}>
                      <a
                        ref={(el) => {
                          mob.itemRefs.current[l.id] = el;
                        }}
                        href={`#${l.id}`}
                        onClick={() => go(l.id)}
                        onPointerEnter={() => setMHovered(l.id)}
                        onPointerDown={() => setMHovered(l.id)}
                        onFocus={() => setMHovered(l.id)}
                        onBlur={() => setMHovered(null)}
                        className={`relative z-10 flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium tracking-wide outline-none transition-colors duration-200 ${
                          lit ? "text-[#FFFFFF]" : "text-[#A6A6A6]"
                        }`}
                      >
                        {l.label}
                        {active === l.id && (
                          <m.span
                            aria-hidden
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_2px_rgba(255,255,255,0.4)]"
                          />
                        )}
                      </a>
                    </m.li>
                  );
                })}
              </m.ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
