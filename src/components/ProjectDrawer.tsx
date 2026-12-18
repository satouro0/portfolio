"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { m } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { EASE, reveal } from "@/lib/motion";
import ProjectCover, { DEFAULT_ACCENT, readableOn } from "./ProjectCover";
import { Txt } from "./Txt";

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="f-mono text-xs text-accent">{n}</span>
      <h4 className="f-display text-2xl font-extrabold tracking-tight sm:text-3xl">{children}</h4>
      <span className="h-px flex-1 bg-primary/10" />
    </div>
  );
}

function Challenge({
  index,
  challenge,
  solution,
  open,
  onToggle,
  accent,
}: {
  index: number;
  challenge: string;
  solution: string;
  open: boolean;
  onToggle: () => void;
  accent: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-primary/[0.04]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-primary/[0.04]"
      >
        <span className="flex min-w-0 items-baseline gap-4">
          <span className="f-mono shrink-0 text-xs" style={{ color: accent }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <Txt className="f-display min-w-0 text-lg font-bold leading-snug">{challenge}</Txt>
        </span>
        <ChevronDown size={18} className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5 sm:pl-[3.75rem]">
            <p className="f-mono text-[11px]" style={{ color: accent }}>
              solution
            </p>
            <p className="mt-2 leading-relaxed text-ink/70">
              <Txt>{solution}</Txt>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryPlaceholder({ project, i, a, b, small = false }: { project: Project; i: number; a: string; b: string; small?: boolean }) {
  return (
    <div
      aria-hidden
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `linear-gradient(135deg, color-mix(in srgb, ${a} 18%, #1A1A1A), #1A1A1A 55%, color-mix(in srgb, ${b} 22%, #1A1A1A))`,
      }}
    >
      <div className="absolute inset-[10%] rounded-lg border border-line bg-bg/70" />
    </div>
  );
}

function Gallery({ project, a, b }: { project: Project; a: string; b: string }) {
  const items = project.gallery ?? [];
  const [i, setI] = useState(0);
  const cur = items[i];
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <div>
      <div className="relative aspect-[21/10] overflow-hidden rounded-2xl border border-line bg-surface">
        {cur.src ? (
          <Image
            key={cur.src}
            src={cur.src}
            alt={cur.alt ?? cur.caption}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            unoptimized
            className="object-cover object-top"
          />
        ) : (
          <GalleryPlaceholder project={project} i={i} a={a} b={b} />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="f-mono min-w-0 text-xs text-ink/70">
          <span className="text-accent">
            {String(i + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
          </span>{" "}
          <Txt>{cur.caption}</Txt>
        </p>
        {items.length > 1 && (
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {items.length > 1 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {items.map((g, k) => (
            <button
              key={k}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Show image ${k + 1}`}
              aria-pressed={k === i}
              className={`relative aspect-[21/10] overflow-hidden rounded-lg border transition-opacity ${
                k === i ? "border-primary" : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              {g.src ? (
                <Image src={g.src} alt="" fill sizes="160px" className="object-cover object-top" />
              ) : (
                <GalleryPlaceholder project={project} i={k} a={a} b={b} small />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectDrawer({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [a, b] = project.accent ?? DEFAULT_ACCENT;
  const [openChallenge, setOpenChallenge] = useState(0);
  const [active, setActive] = useState("overview");

  const sections = useMemo(() => {
    const list: { id: string; label: string }[] = [{ id: "overview", label: "Overview" }];
    if (project.features?.length) list.push({ id: "features", label: "Features" });
    list.push({ id: "stack", label: "Stack" });
    if (project.role || project.contributions?.length) list.push({ id: "role", label: "My role" });
    if (project.implementation?.length) list.push({ id: "implementation", label: "Implementation" });
    if (project.challenges?.length) list.push({ id: "challenges", label: "Challenges" });
    if (project.gallery?.length) list.push({ id: "gallery", label: "Gallery" });
    return list;
  }, [project]);

  const jump = useCallback((id: string) => {
    const root = scrollRef.current;
    const el = root?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    if (root && el) root.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.section ?? "overview")),
      { root, rootMargin: "-20% 0px -65% 0px" },
    );
    root.querySelectorAll("[data-section]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const links = [
    project.liveUrl ? { label: "Live site", href: project.liveUrl } : null,
    project.repoUrl ? { label: "Source code", href: project.repoUrl } : null,
  ].filter((l): l is { label: string; href: string } => l !== null);

  return (
    <div className="fixed inset-0 z-[80] flex justify-end" role="presentation">
      <m.button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 cursor-default bg-black/70"
      />

      <m.aside
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative flex h-full w-full max-w-5xl flex-col border-l border-line bg-bg"
      >
        <div className="z-10 border-b border-line bg-bg px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <p className="f-display min-w-0 truncate text-base font-bold">{project.title}</p>
            <div className="flex shrink-0 items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 text-[13px] font-semibold text-bg transition-opacity hover:opacity-90"
                >
                  Visit website <ArrowUpRight size={15} />
                </a>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-primary hover:text-primary"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <nav aria-label="Project sections" className="-mx-1 mt-3 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jump(s.id)}
                className={`f-mono shrink-0 rounded-full px-3.5 py-1.5 text-[11px] transition-colors ${
                  active === s.id ? "bg-primary/10 text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ProjectCover project={project} index={index} sizes="(min-width: 1024px) 64rem, 100vw" className="aspect-[16/8] w-full" priority />

          <div className="space-y-16 px-5 py-10 sm:px-10 sm:py-14">

            <section data-section="overview">
              <div className="f-mono flex flex-wrap items-center gap-2 text-[11px]">
                <span className="rounded-full border border-line px-3 py-1">{project.category}</span>
                {project.year && <span className="rounded-full border border-line px-3 py-1 text-muted">{project.year}</span>}
                {project.status && <span className="rounded-full bg-primary px-3 py-1 font-medium text-bg">{project.status}</span>}
              </div>
              <h3 className="f-display mt-5 text-4xl font-extrabold leading-[1] tracking-tight sm:text-6xl">{project.title}</h3>
              <div className="mt-5 h-[3px] w-20 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
              {project.tagline && (
                <p className="f-display mt-6 text-xl font-semibold leading-snug sm:text-2xl">
                  <Txt>{project.tagline}</Txt>
                </p>
              )}
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/70 sm:text-lg">
                <Txt>{project.overview ?? project.summary}</Txt>
              </p>

              {project.objectives && project.objectives.length > 0 && (
                <div className="mt-10">
                  <p className="f-mono text-xs text-muted">objectives and purpose</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                    {project.objectives.map((o, i) => (
                      <m.li
                        key={i}
                        {...reveal}
                        className="rounded-2xl border border-line bg-primary/[0.04] p-5 transition-colors duration-300 hover:border-primary/40"
                      >
                        <span className="f-mono text-xs" style={{ color: a }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 leading-relaxed text-ink/90">
                          <Txt>{o}</Txt>
                        </p>
                      </m.li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {project.features && project.features.length > 0 && (
              <section data-section="features">
                <SectionTitle n="01">Key features</SectionTitle>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {project.features.map((f, i) => (
                    <m.li
                      key={i}
                      {...reveal}
                      className="group relative overflow-hidden rounded-2xl border border-line bg-card p-6 shadow-soft transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-primary/40"
                    >
                      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
                      <h5 className="f-display text-xl font-bold">
                        <Txt>{f.title}</Txt>
                      </h5>
                      <p className="mt-2 leading-relaxed text-ink/70">
                        <Txt>{f.text}</Txt>
                      </p>
                    </m.li>
                  ))}
                </ul>
              </section>
            )}

            <section data-section="stack">
              <SectionTitle n="02">Technologies and tools</SectionTitle>
              <div className="f-mono flex flex-wrap gap-2.5 text-[13px]">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className={`rounded-full px-4 py-2 border border-line bg-primary/[0.04]`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>

            {(project.role || (project.contributions && project.contributions.length > 0)) && (
              <section data-section="role">
                <SectionTitle n="03">My role and contributions</SectionTitle>
                {project.role && (
                  <p className="max-w-3xl text-lg leading-relaxed text-ink/90">
                    <Txt>{project.role}</Txt>
                  </p>
                )}
                {project.contributions && project.contributions.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {project.contributions.map((c, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed text-ink/70">
                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: a, color: readableOn(a) }}>
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <Txt>{c}</Txt>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {project.implementation && project.implementation.length > 0 && (
              <section data-section="implementation">
                <SectionTitle n="04">Technical implementation</SectionTitle>
                <ol className="border-t border-line">
                  {project.implementation.map((p, i) => (
                    <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-5">
                      <span className="f-mono pt-0.5 text-xs" style={{ color: a }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="leading-relaxed text-ink/70">
                        <Txt>{p}</Txt>
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <section data-section="challenges">
                <SectionTitle n="05">Challenges and solutions</SectionTitle>
                <div className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <Challenge
                      key={i}
                      index={i}
                      challenge={c.challenge}
                      solution={c.solution}
                      open={openChallenge === i}
                      onToggle={() => setOpenChallenge(openChallenge === i ? -1 : i)}
                      accent={a}
                    />
                  ))}
                </div>
              </section>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <section data-section="gallery">
                <SectionTitle n="06">Gallery</SectionTitle>
                <Gallery project={project} a={a} b={b} />
              </section>
            )}

            {links.length > 0 && (
              <div className="flex flex-wrap gap-3 border-t border-line pt-8">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
                  >
                    {l.label} <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </m.aside>
    </div>
  );
}
