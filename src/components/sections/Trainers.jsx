"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { trainers } from "@/data/trainers";
import { EASE, fadeUp, stagger, viewport } from "@/lib/animations";

function TrainerModal({ trainer, onClose }) {
  useEffect(() => {
    if (!trainer) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.__lenis?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [trainer, onClose]);

  return (
    <AnimatePresence>
      {trainer && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${trainer.name} profile`}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="glass relative grid w-full max-w-3xl bg-ink-2/90 sm:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close trainer profile"
              className="absolute right-3 top-3 z-10 bg-black/50 p-2 text-white hover:text-gold"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            <div className="relative aspect-[4/5] sm:aspect-auto">
              <Photo src={trainer.image} alt={trainer.name} sizes="400px" />
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">
                {trainer.specialization}
              </p>
              <h3 className="mt-2 font-display text-5xl text-white">
                {trainer.name}
              </h3>
              <p className="mt-1 text-sm text-silver">{trainer.experience}</p>
              <p className="mt-5 text-soft">{trainer.bio}</p>
              {trainer.instagram && (
                <a
                  href={trainer.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-sm uppercase tracking-widest text-gold hover:text-gold-light"
                >
                  Instagram
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Trainers() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="trainers" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Trainers"
          lines={["Guidance that", "builds {{greatness.}}"]}
        />
        <motion.ul
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {trainers.map((t, i) => (
            <motion.li key={`${t.name}-${i}`} variants={fadeUp}>
              <button
                type="button"
                onClick={() => setSelected(t)}
                aria-label={`View profile: ${t.name}, ${t.specialization}`}
                className="group block w-full text-left"
              >
                <div className="relative aspect-[3/4] overflow-hidden border border-line bg-card transition-colors duration-300 group-hover:border-gold/60">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <Photo
                      src={t.image}
                      alt={t.name}
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs uppercase tracking-[0.25em] text-silver">
                      {t.specialization}
                    </p>
                    <h3 className="mt-1 font-display text-4xl text-gold">
                      {t.name}
                    </h3>
                    <p className="mt-1 text-sm text-soft">{t.experience}</p>
                  </div>
                </div>
                <p className="mt-4 text-soft">{t.bio}</p>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <TrainerModal trainer={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
