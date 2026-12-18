"use client";

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, m, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { reveal } from "@/lib/motion";
import { RevealLines } from "./RevealText";
import ProjectCover, { DEFAULT_ACCENT, readableOn } from "./ProjectCover";
import ProjectDrawer from "./ProjectDrawer";
import { Txt } from "./Txt";

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const [a, b] = project.accent ?? DEFAULT_ACCENT;
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, color-mix(in srgb, ${a} 16%, transparent), transparent 70%)`;
  const flip = index % 2 === 1;

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  };

  return (
    <m.article
      ref={ref}
      onPointerMove={onMove}
      {...reveal}
      viewport={{ once: true, margin: "-40px" }}
      className="group relative grid w-full min-w-0 overflow-hidden rounded-[28px] border border-line bg-card text-left shadow-soft transition-colors duration-300 hover:border-primary/40 lg:grid-cols-12"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} project details`}
        className="absolute inset-0 z-20 cursor-pointer rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      />
      <m.span
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="overflow-hidden">
          <ProjectCover
            project={project}
            index={index}
            className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-full lg:min-h-[440px]"
          />
        </div>
      </div>

      <div className={`relative flex min-w-0 flex-col justify-between gap-10 p-6 sm:p-9 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div>
          <div className="f-mono flex flex-wrap items-center gap-2 text-[11px]">
            <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
            <span className="rounded-full border border-line px-3 py-1">{project.category}</span>
            {project.year && <span className="rounded-full border border-line px-3 py-1 text-muted">{project.year}</span>}
            {project.status && (
              <span className="rounded-full bg-primary px-3 py-1 font-medium text-bg">{project.status}</span>
            )}
          </div>

          <h3 className="f-display mt-6 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl">{project.title}</h3>
          <div className="mt-4 h-[3px] w-16 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
          {project.tagline && (
            <p className="f-display mt-5 text-lg font-semibold leading-snug text-ink/90">
              <Txt>{project.tagline}</Txt>
            </p>
          )}
          <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink/70">
            <Txt>{project.summary}</Txt>
          </p>

          <div className="f-mono mt-6 flex flex-wrap gap-2 text-[11px]">
            {project.stack.slice(0, 6).map((s) => (
              <span
                key={s}
                className={`rounded-full px-3 py-1 border border-line text-ink/85`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="f-mono inline-flex items-center gap-3 text-sm text-ink">
            View project details
            <span
              style={{ "--on": readableOn(a) } as React.CSSProperties}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-primary/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:text-[color:var(--on)]"
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: a }}
              />
              <ArrowUpRight size={18} className="relative" />
            </span>
          </span>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${project.title} website (opens in a new tab)`}
              className="relative z-30 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Visit website <ArrowUpRight size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </m.article>
  );
}

export default function ProjectsSection() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === "All" || p.category === filter);
  const showFilter = categories.length > 2;

  return (
    <section id="projects" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="min-w-0">
          <p className="f-mono text-xs text-accent">01 / selected work</p>
          <h2 className="f-display mt-4 text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold leading-[0.95] tracking-tight">
            <RevealLines lines={["Things I have", "built so far."]} inView />
          </h2>
        </div>

        {showFilter && (
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex max-w-full flex-wrap gap-1 rounded-2xl border border-line p-1 sm:rounded-full"
          >
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`f-mono rounded-full px-4 py-2 text-xs transition-colors ${
                  filter === c ? "bg-primary text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div key={filter} className="mt-12 grid gap-6 sm:mt-14 sm:gap-8">
        {visible.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} onOpen={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && <ProjectDrawer key={selected.id} project={selected} index={projects.indexOf(selected)} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
