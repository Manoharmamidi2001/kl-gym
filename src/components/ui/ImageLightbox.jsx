"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import Photo from "./Photo";

export default function ImageLightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  const closeRef = useRef(null);

  const go = useCallback(
    (dir) => onChange((index + dir + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.__lenis?.start();
      prev?.focus?.();
    };
  }, [open, go, onClose]);

  const btn =
    "absolute z-10 p-3 text-white transition-colors hover:text-gold bg-black/50";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className={`${btn} right-4 top-4`}
          >
            <X className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className={`${btn} left-3 top-1/2 -translate-y-1/2 sm:left-6`}
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className={`${btn} right-3 top-1/2 -translate-y-1/2 sm:right-6`}
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
          <motion.figure
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative h-full max-h-[80vh] w-full max-w-5xl"
          >
            <Photo
              src={items[index].src}
              alt={items[index].alt}
              sizes="100vw"
              className="!object-contain"
            />
            <figcaption className="absolute -bottom-9 left-0 right-0 text-center text-sm text-soft">
              {items[index].alt} · {index + 1} / {items.length}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
