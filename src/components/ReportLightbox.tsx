"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";

export default function ReportLightbox({ open, onClose, src, alt }: { open: boolean; onClose: () => void; src: string; alt: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="TOEFL score report"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-5 backdrop-blur-sm sm:p-10 md:p-14"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_30px_120px_-20px_rgba(0,0,0,0.9)]"
          >
            <Image src={src} alt={alt} width={2188} height={2368} unoptimized className="block h-auto max-h-[calc(100dvh-5rem)] w-auto max-w-full object-contain sm:max-h-[calc(100dvh-5rem)] md:max-h-[calc(100dvh-7rem)]" />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close score report"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/75 text-white shadow-lg transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X size={18} />
            </button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
