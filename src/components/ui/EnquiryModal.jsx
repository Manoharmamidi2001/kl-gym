"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { EASE } from "@/lib/animations";
import EnquiryForm from "./EnquiryForm";

export default function EnquiryModal({ open, plan, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            data-lenis-prevent
            className="glass relative my-auto w-full max-w-xl bg-ink-2/90 p-6 sm:p-9"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 p-2 text-soft transition-colors hover:text-gold"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            <h2
              id="enquiry-title"
              className="font-display text-4xl text-white sm:text-5xl"
            >
              Join <span className="text-gold">KL FITNESS</span>
            </h2>
            <p className="mb-7 mt-2 text-sm text-soft">
              Leave your details and we will get back to you about membership.
            </p>
            <EnquiryForm key={plan} initialPlan={plan} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
