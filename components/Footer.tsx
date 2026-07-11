export default function Footer() {
  return (
    <footer
      className="py-12"
      style={{
        background: "var(--color-espresso)",
        borderTop: "1px solid rgba(255,253,247,0.08)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-serif text-lg tracking-wide" style={{ color: "var(--color-cream)" }}>
              Velora Coffee
            </p>
            <p className="mt-0.5 font-sans text-xs" style={{ color: "rgba(255,253,247,0.45)" }}>
              Crafted for the quiet moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="font-sans text-xs tracking-wide transition-opacity hover:opacity-60"
                style={{ color: "rgba(255,253,247,0.5)" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-8 pt-6 text-center font-sans text-xs"
          style={{
            borderTop: "1px solid rgba(255,253,247,0.08)",
            color: "rgba(255,253,247,0.25)",
          }}
        >
          © {new Date().getFullYear()} Velora Coffee · Independent concept storefront.
        </div>
      </div>
    </footer>
  );
}
