"use client";

import { motion } from "framer-motion";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { transformations } from "@/data/gymData";
import { fadeUp, stagger, viewport } from "@/lib/animations";

export default function Transformations() {
  return (
    <section id="transformations" className="bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Member Transformations"
          lines={["Real effort.", "Real {{progress.}}"]}
        />
        <motion.ul
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {transformations.map((t, i) => (
            <motion.li
              key={i}
              variants={fadeUp}
              className="border border-line bg-card p-5"
            >
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["Before", t.before],
                  ["After", t.after],
                ].map(([label, src]) => (
                  <div
                    key={label}
                    className="relative aspect-[3/4] overflow-hidden"
                  >
                    <Photo src={src} alt={`${label} photo`} sizes="200px" />
                    <span className="absolute bottom-2 left-2 bg-black/70 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.25em] text-gold">
                {t.goal}
              </p>
              <h3 className="mt-1 font-display text-3xl text-white">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-soft">{t.story}</p>
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-6 text-xs text-muted">
          Placeholder layout. Real transformations will be shown here with
          member permission.
        </p>
      </div>
    </section>
  );
}
