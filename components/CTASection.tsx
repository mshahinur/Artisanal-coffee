"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/lib/content";

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-reveal]", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-bg py-28 sm:py-32 md:py-40"
    >
      <div className="glow-gold pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg)_75%)]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2
          data-cta-reveal
          className="font-serif text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl"
        >
          {content.cta.headline}
        </h2>
        <p
          data-cta-reveal
          className="mx-auto mt-6 max-w-xl text-lg text-text-muted"
        >
          {content.cta.message}
        </p>
        <div data-cta-reveal className="mt-10">
          <a
            href="#shop"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-coffee px-10 py-4 font-sans text-sm font-medium tracking-wide text-cream shadow-[0_10px_30px_rgba(74,44,26,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso hover:shadow-[0_14px_36px_rgba(74,44,26,0.35)]"
          >
            <span className="absolute inset-0 rounded-full border border-gold/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative">{content.cta.buttonText}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
