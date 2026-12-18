import Image from "next/image";
import type { Project } from "@/data/projects";

export const DEFAULT_ACCENT: [string, string] = ["#FFFFFF", "#D9D9D9"];

/** Returns a readable text color (near-black or white) for a given hex background. */
export function readableOn(hex: string): string {
  const m = hex.replace("#", "").match(/^([0-9a-f]{6})$/i);
  if (!m) return "#0B0B0B";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // pick whichever of black/white gives the higher contrast ratio
  return (L + 0.05) / 0.05 > 1.05 / (L + 0.05) ? "#0B0B0B" : "#FFFFFF";
}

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
        background: `linear-gradient(135deg, color-mix(in srgb, ${a} 20%, #1A1A1A), #1A1A1A 52%, color-mix(in srgb, ${b} 24%, #1A1A1A))`,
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

      <span className="f-display absolute bottom-1 right-4 text-[5.5rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,217,217,0.12)] sm:text-[8rem]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
