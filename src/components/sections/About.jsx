"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { images } from "@/data/gymData";
import { EASE, fadeUp, scrollToId, stagger, viewport } from "@/lib/animations";

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="about" className="bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div ref={ref} className="relative pb-10 pr-0 sm:pr-10">
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 hidden h-full w-full border border-gold/40 sm:block"
          />
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={viewport}
            transition={{ duration: 1, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden bg-card"
          >
            <motion.div style={{ y }} className="absolute -inset-[8%]">
              <Photo
                src={images.about}
                alt="Inside the KL FITNESS gym"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="glass absolute bottom-0 right-0 max-w-[16rem] bg-black/60 p-5"
          >
            <p className="font-display text-2xl text-gold">Discipline first</p>
            <p className="mt-1 text-sm text-soft">
              Strength is built one consistent session at a time.
            </p>
          </motion.div>
        </div>

        <div>
          <SectionHeading
            eyebrow="About KL FITNESS"
            lines={["More than a gym.", "A lifestyle of {{strength.}}"]}
          />
          <motion.div
            variants={stagger(0.12, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-8 space-y-5 text-base leading-relaxed text-soft sm:text-lg"
          >
            <motion.p variants={fadeUp}>
              KL FITNESS is a place where people work towards strength, fitness,
              confidence and personal growth. Every member, whether starting out
              or training for size and performance, is part of a community that
              values effort and consistency.
            </motion.p>
            <motion.p variants={fadeUp}>
              Our philosophy is simple: show up, train with purpose and keep
              improving. The environment, the guidance and the people around you
              are here to help you do exactly that.
            </motion.p>
            <motion.div variants={fadeUp} className="pt-3">
              <Button
                arrow
                href="#membership"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("membership");
                }}
              >
                EXPLORE MEMBERSHIP
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
