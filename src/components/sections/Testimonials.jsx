"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { EASE } from "@/lib/animations";

export default function Testimonials() {
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const paginate = useCallback(
    (d) => setState(([i]) => [(i + d + count) % count, d]),
    [count],
  );
  const goTo = (i) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => paginate(1), 6000);
    return () => clearInterval(t);
  }, [paused, paginate]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          lines={["What our members", "{{say.}}"]}
        />

        <div
          className="relative mt-14"
          role="group"
          aria-roledescription="carousel"
          aria-label="Member testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          <div className="glass relative min-h-[18rem] overflow-hidden bg-card/60 px-6 py-12 sm:px-16">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -50 }}
                transition={{ duration: 0.4, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) paginate(1);
                  else if (info.offset.x > 60) paginate(-1);
                }}
                style={{ touchAction: "pan-y" }}
                aria-live="polite"
              >
                <div
                  className="flex justify-center gap-1"
                  role="img"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={`size-5 ${s < t.rating ? "fill-gold text-gold" : "text-line"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mx-auto mt-6 max-w-2xl text-lg text-white sm:text-2xl">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 font-display text-2xl text-gold">
                  {t.name}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous testimonial"
              className="border border-line p-3 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className="p-2"
                >
                  <span
                    className={`block h-1 transition-all duration-300 ${
                      i === index ? "w-8 bg-gold" : "w-4 bg-line"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next testimonial"
              className="border border-line p-3 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">
            Placeholder reviews. Replace with real member testimonials.
          </p>
        </div>
      </div>
    </section>
  );
}
