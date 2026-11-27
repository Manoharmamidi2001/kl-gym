"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/components/ui/EnquiryContext";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { programs } from "@/data/programs";
import { fadeUp, stagger } from "@/lib/animations";

export default function Programs() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="programs" className="bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Training Programs"
          lines={["Train for", "your {{goals.}}"]}
        />

        <motion.ul
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-5 md:grid-cols-3 md:auto-rows-[minmax(14rem,auto)]"
        >
          {programs.map((p) => (
            <motion.li key={p.id} variants={fadeUp} className={p.layout}>
              <button
                type="button"
                onClick={() => openEnquiry()}
                aria-label={`Enquire about ${p.title}`}
                className="group relative flex h-full min-h-[inherit] w-full flex-col justify-end overflow-hidden border border-line bg-card p-7 text-left transition-colors duration-300 hover:border-gold/60"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  <Photo
                    src={p.image}
                    alt={p.title}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition-opacity duration-300 group-hover:from-black/95"
                />
                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                    {p.label}
                  </span>
                  <h3 className="mt-2 font-display text-4xl text-white sm:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-silver">{p.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white">
                    Explore program
                    <ArrowUpRight
                      className="size-5 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
