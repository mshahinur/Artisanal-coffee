"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/lib/cartContext";
import { content } from "@/lib/content";

const { product } = content;

export default function ProductSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgColRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);

  const [selectedSize, setSelectedSize] = useState(product.sizes[1]); // default 500g
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Reveal
      gsap.from(imgColRef.current, {
        opacity: 0, x: -50, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      });
      gsap.from(infoColRef.current, {
        opacity: 0, x: 50, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      });

      // Parallax — image drifts up slower
      gsap.to(imgColRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Parallax — text drifts up faster
      gsap.to(infoColRef.current, {
        y: -30,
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

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: `velora-${selectedSize.label}`,
        name: product.name,
        size: selectedSize.label,
        price: selectedSize.price,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    openCart();
  }

  return (
    <section
      id="shop"
      ref={sectionRef}
      className="relative py-24 sm:py-28 md:py-32"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184,138,68,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section label */}
        <div className="mb-14 text-center">
          <span className="label-text">THE PRODUCT</span>
        </div>

        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          {/* Left — Product image */}
          <div ref={imgColRef}>
            <div
              className="group relative overflow-hidden rounded-3xl"
              style={{
                background: "var(--color-bg-secondary)",
                boxShadow: "0 20px 60px rgba(74,44,26,0.12)",
              }}
            >
              <Image
                src="/product-img.png"
                alt="Velora Coffee — Artisanal White Roast"
                width={600}
                height={720}
                unoptimized
                className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right — Product info */}
          <div ref={infoColRef} className="flex flex-col gap-6">
            <div>
              <span className="label-text">SIGNATURE ROAST</span>
              <h2
                className="mt-3 font-serif leading-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--color-espresso)" }}
              >
                {product.name}
              </h2>
              <p className="mt-2 font-sans text-sm tracking-wide" style={{ color: "var(--color-text-muted)" }}>
                {product.subtitle}
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: product.rating }).map((_, i) => (
                  <span key={i} style={{ color: "var(--color-gold)", fontSize: "1.1rem" }}>★</span>
                ))}
              </div>
              <span className="font-sans text-sm" style={{ color: "var(--color-text-muted)" }}>
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Divider */}
            <div className="h-px w-16" style={{ background: "var(--color-gold)" }} />

            {/* Description */}
            <p className="font-sans text-base leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
              {product.description}
            </p>

            {/* Size picker */}
            <div>
              <p className="mb-3 font-sans text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-espresso)" }}>
                Select Size
              </p>
              <div className="flex gap-3">
                {product.sizes.map((size) => {
                  const active = size.label === selectedSize.label;
                  return (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSize(size)}
                      className="flex flex-col items-center rounded-xl border px-5 py-3 font-sans transition-all duration-200"
                      style={{
                        borderColor: active ? "var(--color-coffee)" : "var(--color-border)",
                        background: active ? "var(--color-coffee)" : "var(--color-cream)",
                        color: active ? "var(--color-cream)" : "var(--color-coffee)",
                        boxShadow: active ? "0 4px 16px rgba(74,44,26,0.18)" : "none",
                        transform: active ? "translateY(-2px)" : "none",
                      }}
                    >
                      <span className="text-sm font-semibold">{size.label}</span>
                      <span className="text-xs opacity-80">${size.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4">
              {/* Qty */}
              <div
                className="flex items-center overflow-hidden rounded-xl border"
                style={{ borderColor: "var(--color-border)" }}
              >
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-12 items-center justify-center font-sans text-lg transition-colors hover:bg-bg-secondary"
                  style={{ color: "var(--color-coffee)" }}
                >
                  −
                </button>
                <span
                  className="w-10 text-center font-sans font-semibold"
                  style={{ color: "var(--color-espresso)" }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-12 w-12 items-center justify-center font-sans text-lg transition-colors hover:bg-bg-secondary"
                  style={{ color: "var(--color-coffee)" }}
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 font-sans font-semibold tracking-wide transition-all duration-300"
                style={{
                  background: added ? "var(--color-gold)" : "var(--color-coffee)",
                  color: "var(--color-cream)",
                  boxShadow: "0 8px 24px rgba(74,44,26,0.25)",
                  transform: "translateY(0)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 14px 32px rgba(74,44,26,0.30)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(74,44,26,0.25)"; }}
              >
                {added ? (
                  <>✓ Added to Cart</>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    Add to Cart — ${(selectedSize.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 pt-2">
              {product.badges.map((b) => (
                <div key={b.text} className="flex items-center gap-1.5">
                  <span style={{ color: "var(--color-gold)" }}>{b.icon}</span>
                  <span className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="section-divider mt-24" />
    </section>
  );
}
