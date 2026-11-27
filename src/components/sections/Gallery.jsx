"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { useState } from "react";
import ImageLightbox from "@/components/ui/ImageLightbox";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryItems } from "@/data/gymData";
import { fadeUp, stagger, viewport } from "@/lib/animations";

export default function Gallery() {
  const [index, setIndex] = useState(null);

  return (
    <section id="gallery" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          lines={["Inside the", "{{KL FITNESS}} experience."]}
        />
        <motion.ul
          variants={stagger(0.08, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid auto-rows-[14rem] gap-3 sm:auto-rows-[16rem] md:grid-cols-4"
        >
          {galleryItems.map((item, i) => (
            <motion.li
              key={item.alt}
              variants={fadeUp}
              className={`${item.span} min-h-0`}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${item.alt}`}
                className="group relative block h-full w-full overflow-hidden border border-line"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                  <Photo
                    src={item.src}
                    alt={item.alt}
                    sizes="(min-width: 768px) 25vw, 100vw"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gold/0 transition-colors duration-300 group-hover:bg-gold/20"
                />
                <span className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 text-xs uppercase tracking-widest text-white">
                  {item.alt}
                </span>
                <Expand
                  className="absolute right-3 top-3 size-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <ImageLightbox
        items={galleryItems}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
      />
    </section>
  );
}
