"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { INTRO_DURATION, INTRO_KEY } from "@/components/layout/Intro";
import Button from "@/components/ui/Button";
import { useEnquiry } from "@/components/ui/EnquiryContext";
import Photo from "@/components/ui/Photo";
import { images } from "@/data/gymData";
import { scrollToId } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef(null);
  const { openEnquiry } = useEnquiry();

  useLayoutEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    // On first visit, wait for the intro curtain to lift.
    const firstVisit = !sessionStorage.getItem(INTRO_KEY);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: firstVisit ? INTRO_DURATION + 0.2 : 0,
      });
      tl.from(
        "[data-hero-bg]",
        { scale: 1.15, duration: 1.4, ease: "power2.out" },
        0,
      )
        .from("[data-hero-label]", { y: 20, opacity: 0, duration: 0.6 }, 0.2)
        .from(
          "[data-hero-line]",
          { yPercent: 110, duration: 0.9, stagger: 0.14 },
          0.35,
        )
        .from("[data-hero-gold]", { opacity: 0, x: -24, duration: 0.8 }, 0.75)
        .from(
          "[data-hero-rule]",
          { scaleX: 0, transformOrigin: "left", duration: 0.8 },
          0.8,
        )
        .from("[data-hero-text]", { y: 24, opacity: 0, duration: 0.7 }, 0.95)
        .from(
          "[data-hero-cta]",
          { y: 24, opacity: 0, duration: 0.6, stagger: 0.12 },
          1.1,
        )
        .from("[data-hero-scroll]", { opacity: 0, y: -10, duration: 0.6 }, 1.5);

      // Subtle background parallax.
      gsap.to("[data-hero-bg]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-svh items-end overflow-hidden bg-black pb-24 pt-32 sm:items-center sm:pb-16"
    >
      <div data-hero-bg className="absolute -inset-x-0 -top-[6%] bottom-[-6%]">
        <Photo
          src={images.hero}
          alt="Athlete training at KL FITNESS" priority className="object-[50%_18%]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p
          data-hero-label
          className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
        >
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          Welcome to KL FITNESS
        </p>

        <h1 className="hero-title font-display text-white">
          <span className="line-mask">
            <span data-hero-line className="block">
              Built by discipline.
            </span>
          </span>
          <span className="line-mask">
            <span data-hero-line className="block">
              Defined by{" "}
              <span data-hero-gold className="inline-block text-gold">
                strength.
              </span>
            </span>
          </span>
        </h1>

        <div
          data-hero-rule
          aria-hidden="true"
          className="my-8 h-0.5 w-24 bg-gradient-to-r from-gold-dark via-gold-light to-gold"
        />

        <p
          data-hero-text
          className="max-w-xl text-base leading-relaxed text-silver sm:text-lg"
        >
          Push beyond your limits. Build strength, improve performance and
          transform yourself with a fitness community that motivates you to
          become better every day.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <div data-hero-cta>
            <Button
              arrow
              className="w-full sm:w-auto"
              onClick={() => openEnquiry()}
            >
              JOIN THE MOVEMENT
            </Button>
          </div>
          <div data-hero-cta>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              href="#programs"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("programs");
              }}
            >
              EXPLORE PROGRAMS
            </Button>
          </div>
        </div>
      </div>

      <a
        data-hero-scroll
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("about");
        }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-soft transition-colors hover:text-gold sm:flex"
      >
        Scroll
        <ChevronDown
          className="size-5 animate-bounce text-gold"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
