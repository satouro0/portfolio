"use client";

import { m } from "framer-motion";
import { EASE } from "@/lib/motion";

export function RevealLines({
  lines,
  className = "",
  delay = 0,
  inView = false,
  lineClassName = "",
}: {
  lines: string[];
  className?: string;
  delay?: number;
  inView?: boolean;
  lineClassName?: string;
}) {
  return (
    <span className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.12em]">
          <m.span
            className={`block ${lineClassName}`}
            initial={{ y: "110%" }}
            {...(inView
              ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-60px" } }
              : { animate: { y: "0%" } })}
            transition={{ duration: 0.7, delay: delay + i * 0.08, ease: EASE }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </span>
  );
}
