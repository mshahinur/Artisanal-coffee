"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Props {
  frames: string[];
  label: string;
  labelSub: string;
}

export default function HeroCompare({ frames, label, labelSub }: Props) {
  const TOTAL = frames.length;
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const frameStateRef = useRef({ frame: 0 });
  const currentFrameRef = useRef(-1);
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef(0);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(TOTAL).fill(null);
    let count = 0;

    frames.forEach((src, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      img.onload = img.onerror = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        count++;
        setLoaded(count);
        if (count === Math.min(20, TOTAL)) setReady(true);
      };
    });

    return () => { cancelled = true; };
  }, [frames, TOTAL]);

  useEffect(() => {
    if (!ready) return;
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!canvas || !section || !pin) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      currentFrameRef.current = -1;
      render(frameStateRef.current.frame);
    }

    function render(raw: number) {
      const i = Math.round(raw);
      if (i === currentFrameRef.current) return;
      const img = imagesRef.current[i];
      if (!img?.complete || !img.naturalWidth || !ctx || !canvas) return;
      currentFrameRef.current = i;

      const cw = window.innerWidth, ch = window.innerHeight;
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const cr = cw / ch, ir = iw / ih;
      let sx = 0, sy = 0, sw = iw, sh = ih;
      if (ir > cr) { sw = ih * cr; sx = (iw - sw) / 2; }
      else { sh = iw / cr; sy = (ih - sh) / 2; }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }

    function schedule(raw: number) {
      pendingRef.current = raw;
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        render(pendingRef.current);
      });
    }

    resizeCanvas();
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(t); t = setTimeout(resizeCanvas, 150); };
    window.addEventListener("resize", onResize);

    const gctx = gsap.context(() => {
      gsap.set(frameStateRef.current, { frame: 0 });
      gsap.to(frameStateRef.current, {
        frame: TOTAL - 1,
        ease: "none",
        onUpdate: () => schedule(frameStateRef.current.frame),
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          scrub: 1,
          pin: pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      gctx.revert();
    };
  }, [ready, TOTAL]);

  const progress = Math.min(100, Math.round((loaded / TOTAL) * 100));

  return (
    <section ref={sectionRef} className="relative w-full" style={{ height: "400vh" }}>
      {/* Label badge */}
      <div className="absolute top-6 left-1/2 z-50 -translate-x-1/2 pointer-events-none"
        style={{ position: "sticky" }}>
      </div>

      <div ref={pinRef} className="relative h-screen w-full overflow-hidden" style={{ background: "#0e0b08" }}>
        <canvas ref={canvasRef} className="absolute inset-0" style={{ width: "100%", height: "100%", display: "block" }} />

        {/* Corner label */}
        <div className="pointer-events-none absolute top-6 left-6 z-20 rounded-xl px-4 py-2"
          style={{ background: "rgba(74,44,26,0.75)", backdropFilter: "blur(8px)" }}>
          <p className="font-serif text-sm font-semibold tracking-widest" style={{ color: "#fffdf7" }}>{label}</p>
          <p className="mt-0.5 text-xs tracking-wide" style={{ color: "rgba(255,253,247,0.6)" }}>{labelSub}</p>
        </div>

        {!ready && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center" style={{ background: "#faf7f1" }}>
            <p className="font-serif text-lg tracking-wide" style={{ color: "#4a2c1a" }}>Loading frames…</p>
            <div className="mt-4 h-px w-40" style={{ background: "rgba(74,44,26,0.14)" }} />
            <p className="mt-3 text-xs font-semibold tracking-[0.2em]" style={{ color: "#b88a44" }}>{progress}%</p>
          </div>
        )}
      </div>
    </section>
  );
}
