"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import { EASE } from "@/lib/animations";

export const INTRO_KEY = "kl-intro-seen";
export const INTRO_DURATION = 1.5; // seconds before the curtain lifts

// Short branded intro, shown once per browser session.
export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || sessionStorage.getItem(INTRO_KEY)) {
      setShow(false);
      return;
    }
    sessionStorage.setItem(INTRO_KEY, "1");
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => setShow(false), INTRO_DURATION * 1000);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="scale-150"
          >
            <Logo />
          </motion.div>
          <div className="mt-8 h-px w-48 overflow-hidden bg-line">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: INTRO_DURATION - 0.3, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
