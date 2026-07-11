"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { CartItem } from "@/lib/cartContext";

interface Props {
  items: CartItem[];
  total: number;
  onClose: () => void;
}

export default function CheckoutModal({ items, total, onClose }: Props) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.25, ease: "power2.out" }
    );
    gsap.fromTo(
      modalRef.current,
      { opacity: 0, scale: 0.95, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power3.out" }
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function close() {
    gsap.to(modalRef.current, { opacity: 0, scale: 0.95, y: 16, duration: 0.25, ease: "power2.in" });
    gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, ease: "power2.in", onComplete: onClose });
  }

  const orderSummary = items
    .map((i) => `${i.name} (${i.size}, ${i.grind}, ${i.purchase}) x${i.quantity} — $${(i.price * i.quantity).toFixed(2)}`)
    .join("\n");

  const whatsappText = encodeURIComponent(
    `Hi! I'd like to order from Velora Coffee:\n\n${orderSummary}\n\nTotal: $${total.toFixed(2)}`
  );

  return (
    <div
      ref={backdropRef}
      onClick={close}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: "rgba(30,23,18,0.55)", backdropFilter: "blur(4px)" }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl p-5 sm:rounded-3xl sm:p-8"
        style={{
          background: "var(--color-cream)",
          boxShadow: "0 32px 80px rgba(30,23,18,0.25)",
        }}
      >
        {/* Close */}
          <button
            onClick={close}
            aria-label="Close checkout"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-bg-secondary)]"
          style={{ color: "var(--color-text-muted)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mb-3 text-3xl">☕</div>
          <h3 id="checkout-title" className="font-serif text-2xl" style={{ color: "var(--color-espresso)" }}>
            How would you like to order?
          </h3>
          <p className="mt-1 font-sans text-sm" style={{ color: "var(--color-text-muted)" }}>
            Concept checkout · no payment will be processed.
          </p>
        </div>

        {/* Order summary */}
        <div
          className="mb-6 rounded-2xl p-4"
          style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)" }}
        >
          {items.map((i) => (
            <div key={i.id} className="flex justify-between py-1">
              <span className="font-sans text-sm" style={{ color: "var(--color-text-muted)" }}>
                {i.name} · {i.size} · {i.grind} × {i.quantity}
              </span>
              <span className="font-sans text-sm font-semibold" style={{ color: "var(--color-espresso)" }}>
                ${(i.price * i.quantity).toFixed(2)}
              </span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t pt-2" style={{ borderColor: "var(--color-border)" }}>
            <span className="font-sans text-sm font-semibold" style={{ color: "var(--color-espresso)" }}>Total</span>
            <span className="font-serif text-lg font-semibold" style={{ color: "var(--color-gold)" }}>
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3">
          <a
            href="https://shahinur.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{
              borderColor: "var(--color-border)",
              background: "var(--color-bg)",
            }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
              style={{ background: "var(--color-bg-secondary)" }}>📧</span>
            <div>
              <p className="font-sans text-sm font-semibold" style={{ color: "var(--color-espresso)" }}>
                Create Demo Order
              </p>
              <p className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>
                Preview the confirmation flow
              </p>
            </div>
          </a>

          <a
            href={`https://wa.me/8801690070097?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{
              borderColor: "var(--color-border)",
              background: "var(--color-bg)",
            }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
              style={{ background: "var(--color-bg-secondary)" }}>💬</span>
            <div>
              <p className="font-sans text-sm font-semibold" style={{ color: "var(--color-espresso)" }}>
                WhatsApp
              </p>
              <p className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>
                Message us directly
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
