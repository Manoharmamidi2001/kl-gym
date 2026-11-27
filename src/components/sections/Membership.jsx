"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { useEnquiry } from "@/components/ui/EnquiryContext";
import SectionHeading from "@/components/ui/SectionHeading";
import { membershipPlans, PRICE_PLACEHOLDER } from "@/data/membershipPlans";
import { fadeUp, stagger, viewport } from "@/lib/animations";

export default function Membership() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="membership" className="bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Membership Plans"
          lines={["Invest in your", "{{strength.}}"]}
        />

        <motion.ul
          variants={stagger(0.14, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid items-stretch gap-6 md:grid-cols-3"
        >
          {membershipPlans.map((plan) => (
            <motion.li
              key={plan.id}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.2 }}
              className={`relative flex flex-col p-8 ${
                plan.recommended
                  ? "glass border-gold bg-gold/[0.06] shadow-[0_0_60px_-20px_rgba(212,175,55,0.5)]"
                  : "border border-gold/30 bg-card"
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-8 bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
                  Recommended
                </span>
              )}
              <h3 className="font-display text-4xl text-white">{plan.name}</h3>
              <p className="mt-1 text-sm uppercase tracking-widest text-gold">
                {plan.duration}
              </p>
              <p className="mt-8 font-display text-5xl text-white">
                {plan.price ?? PRICE_PLACEHOLDER}
              </p>
              <ul className="mb-10 mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-soft">
                    <Check
                      className="size-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.recommended ? "primary" : "outline"}
                onClick={() => openEnquiry(plan.name)}
                aria-label={`Join now, ${plan.name} membership`}
              >
                JOIN NOW
              </Button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
