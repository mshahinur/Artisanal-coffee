"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/lib/content";

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Reveal
      gsap.from("[data-story-reveal]", {
        opacity: 0, y: 40, duration: 1, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      // Parallax — headline drifts up slower than scroll
      gsap.to(headlineRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Parallax — paragraph drifts slightly faster
      gsap.to(paraRef.current, {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Background glow drifts down (opposite direction)
      gsap.to(glowRef.current, {
        y: 60,
        ease: "none",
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
    <section ref={sectionRef} className="relative overflow-hidden bg-bg py-16 sm:py-24 md:py-32">
      {/* Parallax background glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute -top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(184,138,68,0.1) 0%, transparent 70%)" }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div ref={headlineRef} data-story-reveal>
            <span className="label-text">{content.story.label}</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:mt-5 sm:text-4xl md:text-5xl">
              {content.story.headline}
            </h2>
            <div className="mt-6 h-px w-20 bg-gold" />
          </div>
          <div ref={paraRef} data-story-reveal className="flex items-center">
            <p className="font-sans text-base leading-relaxed text-text-muted sm:text-lg">
              {content.story.paragraph}
            </p>
          </div>
        </div>
      </div>
      <div className="section-divider mt-16 sm:mt-24" />
    </section>
  );
}
