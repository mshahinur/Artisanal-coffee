"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/lib/content";

export default function FeatureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-feature-card]", {
        opacity: 0,
        y: 30,
        scale: 0.96,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Parallax — cards drift up as section scrolls by
      gsap.to("[data-feature-card]", {
        y: -40,
        ease: "none",
        stagger: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-bg-secondary py-16 sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 text-center sm:mb-14">
          <span className="label-text">WHAT MAKES IT VELORA</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {content.features.map((feature) => (
            <div
              key={feature.title}
              data-feature-card
              className="group relative rounded-2xl border border-border bg-cream/60 p-6 shadow-[0_8px_30px_rgba(74,44,26,0.08)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <div className="absolute right-5 top-5 h-2 w-2 rounded-full bg-gold opacity-70 transition-opacity group-hover:opacity-100" />
              <h3 className="font-serif text-xl text-espresso">
                {feature.title}
              </h3>
              <div className="my-4 h-px w-10 bg-gold" />
              <p className="text-sm leading-relaxed text-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
