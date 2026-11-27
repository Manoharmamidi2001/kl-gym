"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { useEnquiry } from "@/components/ui/EnquiryContext";
import Photo from "@/components/ui/Photo";
import { images } from "@/data/gymData";
import { EASE, viewport } from "@/lib/animations";

export default function FinalCTA() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="relative flex min-h-[32rem] items-center justify-center overflow-hidden border-t border-gold/20 py-28 text-center">
      <Photo src={images.finalCta} alt="Training at KL FITNESS" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-black/75" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative px-5"
      >
        <h2 className="hero-title font-display text-white">
          Stop waiting.
          <br />
          <span className="text-gold">Start building.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-silver">
          Your strongest version is waiting. Take the first step today.
        </p>
        <div className="mt-10">
          <Button arrow onClick={() => openEnquiry()}>
            JOIN KL FITNESS
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
