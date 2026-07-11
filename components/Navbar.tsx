"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cartContext";

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 80) {
        navRef.current.style.boxShadow = "0 4px 24px rgba(74,44,26,0.10)";
      } else {
        navRef.current.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full transition-shadow duration-300"
      style={{
        background: "rgba(250,247,241,0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <p className="border-b px-3 py-1.5 text-center font-sans text-[0.58rem] font-semibold tracking-[0.1em] sm:px-4 sm:text-[0.65rem] sm:tracking-[0.16em]" style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}>
        CONCEPT STOREFRONT · DEMONSTRATION CHECKOUT
      </p>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        {/* Wordmark */}
        <a
          href="#"
          className="font-serif text-lg tracking-wide sm:text-xl"
          style={{ color: "var(--color-espresso)" }}
        >
          Velora Coffee
        </a>

        {/* Nav links — desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {["Story", "Roast", "Shop"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="label-text transition-opacity hover:opacity-60"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Cart button */}
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-200 hover:opacity-70"
          style={{ color: "var(--color-espresso)" }}
          aria-label="Open cart"
        >
          {/* Bag icon */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>

          <span className="hidden font-sans text-sm font-medium sm:block" style={{ color: "var(--color-coffee)" }}>
            Cart
          </span>

          {/* Badge */}
          {totalItems > 0 && (
            <span
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full font-sans text-xs font-semibold"
              style={{ background: "var(--color-gold)", color: "var(--color-cream)" }}
            >
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
