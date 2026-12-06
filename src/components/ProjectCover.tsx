import Image from "next/image";
import type { Project } from "@/data/projects";

export const DEFAULT_ACCENT: [string, string] = ["#FF6B2C", "#4F7DF0"];

export default function ProjectCover({
  project,
  index,
  className = "",
  sizes = "(min-width: 1024px) 58vw, 100vw",
  priority = false,
}: {
  project: Project;
  index: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [a, b] = project.accent ?? DEFAULT_ACCENT;
  const shot = project.gallery?.find((g) => g.src);

  if (shot?.src) {
    return (
      <div className={`relative overflow-hidden bg-surface ${className}`}>
        <Image
          src={shot.src}
          alt={shot.alt ?? `${project.title} preview`}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized
          className="object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, color-mix(in srgb, ${a} 20%, #111B30), #111B30 52%, color-mix(in srgb, ${b} 24%, #111B30))`,
      }}
    >
      <div
        className="absolute -left-[10%] -top-[30%] h-[80%] w-[70%]"
        style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${a} 38%, transparent), transparent)` }}
      />
      <div
        className="absolute -bottom-[35%] -right-[10%] h-[85%] w-[70%]"
        style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${b} 38%, transparent), transparent)` }}
      />

      <div className="absolute inset-[8%] overflow-hidden rounded-xl border border-line bg-bg/75 shadow-soft">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-primary/25" />
          <span className="h-2 w-2 rounded-full bg-primary/25" />
          <span className="h-2 w-2 rounded-full bg-primary/25" />
          <span className="ml-3 h-2 w-1/3 rounded-full bg-primary/10" />
        </div>
        <div className="space-y-3 p-4 sm:p-5">
          <div className="h-3 w-1/3 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
          <div className="h-2 w-2/3 rounded-full bg-primary/15" />
          <div className="h-2 w-1/2 rounded-full bg-primary/10" />
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 rounded-lg border border-line bg-primary/[0.04] sm:h-20" />
            ))}
          </div>
        </div>
      </div>

      <span className="f-display absolute bottom-1 right-4 text-[5.5rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(79,125,240,0.25)] sm:text-[8rem]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
