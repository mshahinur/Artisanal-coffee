"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/lib/content";
import { framePaths } from "@/lib/frameManifest";

const lastFrame = framePaths[framePaths.length - 1];

export default function ProductDetails() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-detail-item]", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-bg py-16 sm:py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] blur-2xl"
        style={{
          backgroundImage: `url(${lastFrame})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 sm:mb-14">
          <span className="label-text">SIGNATURE ROAST PROFILE</span>
        </div>
        <div className="grid gap-8 min-[460px]:grid-cols-2 md:grid-cols-4 md:gap-10">
          {content.productDetails.map((detail, i) => (
            <div key={detail.label} data-detail-item>
              <span className="font-serif text-4xl text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="my-4 h-px w-full bg-border" />
              <h3 className="font-serif text-lg text-espresso">
                {detail.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
