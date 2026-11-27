"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden px-7 py-3 font-display text-lg tracking-widest transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-gold text-black hover:bg-gold-light focus-visible:bg-gold-light",
  outline:
    "border border-gold/60 text-white hover:border-gold hover:bg-gold hover:text-black",
  ghost: "text-gold hover:text-gold-light",
};

export default function Button({
  variant = "primary",
  href,
  arrow = false,
  className = "",
  children,
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="size-5 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );
  const tap = { whileTap: { scale: 0.97 }, transition: { duration: 0.15 } };

  if (href) {
    return (
      <motion.a href={href} className={cls} {...tap} {...props}>
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" className={cls} {...tap} {...props}>
      {content}
    </motion.button>
  );
}
