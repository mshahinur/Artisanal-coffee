"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useCart } from "@/lib/cartContext";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, totalPrice, isOpen, closeCart } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;
    if (!drawer || !overlay) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(drawer, { x: "100%" });
      gsap.set(overlay, { opacity: 0, display: "block" });
      gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(drawer, { x: "0%", duration: 0.4, ease: "power3.out" });
    } else {
      gsap.to(drawer, { x: "100%", duration: 0.35, ease: "power3.in" });
      gsap.to(overlay, {
        opacity: 0, duration: 0.3, ease: "power2.in",
        onComplete: () => { if (overlay) overlay.style.display = "none"; },
      });
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    if (isOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={closeCart}
        className="fixed inset-0 z-40"
        style={{ background: "rgba(30,23,18,0.45)", display: "none" }}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed right-0 top-0 z-50 flex h-full flex-col"
        style={{
          width: "min(420px, 100vw)",
          background: "var(--color-cream)",
          boxShadow: "-8px 0 40px rgba(30,23,18,0.15)",
          transform: "translateX(100%)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div>
            <h2 className="font-serif text-xl" style={{ color: "var(--color-espresso)" }}>
              Your Cart
            </h2>
            <p className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>
              {items.length === 0 ? "Empty" : `${items.reduce((s, i) => s + i.quantity, 0)} item${items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-bg-secondary)]"
            style={{ color: "var(--color-coffee)" }}
            aria-label="Close cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20">
              <div style={{ fontSize: "2.5rem", opacity: 0.3 }}>☕</div>
              <p className="font-serif text-lg" style={{ color: "var(--color-text-muted)" }}>Your cart is empty</p>
              <button
                onClick={closeCart}
                className="font-sans text-sm underline underline-offset-4 transition-opacity hover:opacity-60"
                style={{ color: "var(--color-gold)" }}
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl p-3 sm:gap-4 sm:p-4"
                  style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)" }}
                >
                  {/* Coffee icon */}
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl"
                    style={{ background: "var(--color-bg-secondary)" }}
                  >
                    ☕
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm font-medium truncate" style={{ color: "var(--color-espresso)" }}>
                      {item.name}
                    </p>
                    <p className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {item.size} · ${item.price.toFixed(2)} each
                    </p>
                    <p className="font-sans text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {item.grind} · {item.purchase}
                    </p>

                    {/* Qty controls */}
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border text-sm transition-colors hover:bg-[var(--color-bg-secondary)]"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-coffee)" }}
                      >−</button>
                      <span className="w-5 text-center font-sans text-sm font-medium" style={{ color: "var(--color-espresso)" }}>
                        {item.quantity}
                      </span>
                      <button
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border text-sm transition-colors hover:bg-[var(--color-bg-secondary)]"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-coffee)" }}
                      >+</button>
                    </div>
                  </div>

                  {/* Price + remove */}
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-serif text-sm font-semibold" style={{ color: "var(--color-espresso)" }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="font-sans text-xs underline underline-offset-2 transition-opacity hover:opacity-50"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-4 py-4 sm:px-6 sm:py-5"
            style={{ borderTop: "1px solid var(--color-border)" }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-sans text-sm" style={{ color: "var(--color-text-muted)" }}>Subtotal</span>
              <span className="font-serif text-xl font-semibold" style={{ color: "var(--color-espresso)" }}>
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full rounded-xl py-4 font-sans font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "var(--color-coffee)",
                color: "var(--color-cream)",
                boxShadow: "0 8px 24px rgba(74,44,26,0.25)",
              }}
            >
              Proceed to Checkout
            </button>
            <button
              onClick={closeCart}
              className="mt-3 w-full font-sans text-sm underline underline-offset-4 transition-opacity hover:opacity-60"
              style={{ color: "var(--color-text-muted)" }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      {showCheckout && (
        <CheckoutModal
          items={items}
          total={totalPrice}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </>
  );
}
