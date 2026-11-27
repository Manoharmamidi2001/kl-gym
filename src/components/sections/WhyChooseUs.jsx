"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Dumbbell,
  Flame,
  HeartHandshake,
  UserCheck,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChoose } from "@/data/gymData";
import { fadeUp, stagger, viewport } from "@/lib/animations";

const icons = {
  Dumbbell,
  ClipboardCheck,
  Zap,
  UserCheck,
  Flame,
  HeartHandshake,
};

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why KL FITNESS"
          lines={["Why train", "with {{us?}}"]}
        />

        <motion.ul
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChoose.map((f) => {
            const Icon = icons[f.icon];
            return (
              <motion.li
                key={f.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="group border border-line bg-card p-8 transition-[border-color,box-shadow] duration-300 hover:border-gold/60 hover:shadow-[0_0_40px_-12px_rgba(212,175,55,0.35)]"
              >
                <Icon
                  className="size-9 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="mt-6 font-display text-3xl text-white">
                  {f.title}
                </h3>
                <p className="mt-3 text-soft">{f.text}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
