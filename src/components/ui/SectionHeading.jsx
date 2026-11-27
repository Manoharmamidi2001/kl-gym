"use client";

import { motion } from "framer-motion";
import { EASE, viewport } from "@/lib/animations";

// `lines` is an array of strings; wrap a phrase in {{ }} to highlight it in gold.
export default function SectionHeading({
  eyebrow,
  lines,
  as: Tag = "h2",
  align = "left",
  className = "",
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`${alignCls} ${className}`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
        >
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {eyebrow}
        </motion.p>
      )}
      <Tag className="section-title font-display text-white">
        {lines.map((line, i) => (
          <span key={line} className="line-mask">
            <motion.span
              className="block"
              initial={{ y: "105%" }}
              whileInView={{ y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            >
              {line.split(/(\{\{.*?\}\})/).map((part) =>
                part.startsWith("{{") ? (
                  <span key={part} className="text-gold">
                    {part.slice(2, -2)}
                  </span>
                ) : (
                  part
                ),
              )}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
