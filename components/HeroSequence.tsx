"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { framePaths } from "@/lib/frameManifest";

const TOTAL_FRAMES = framePaths.length;

export default function HeroSequence() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const frameStateRef = useRef({ frame: 0 });
  const currentFrameRef = useRef(-1);
  const rafRef = useRef<number | null>(null);
  const pendingFrameRef = useRef(0);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(TOTAL_FRAMES).fill(null);
    let loadedCount = 0;

    function loadOne(i: number) {
      const img = new Image();
      img.decoding = "async";
      img.src = framePaths[i];
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        loadedCount++;
        setLoaded(loadedCount);
        if (loadedCount === 20) setReady(true);
      };
      img.onerror = () => {
        if (cancelled) return;
        loadedCount++;
        setLoaded(loadedCount);
        if (loadedCount === 20) setReady(true);
      };
    }

    // Load first 30 frames immediately, then the rest
    for (let i = 0; i < Math.min(30, TOTAL_FRAMES); i++) loadOne(i);
    setTimeout(() => {
      if (cancelled) return;
      for (let i = 30; i < TOTAL_FRAMES; i++) loadOne(i);
    }, 100);

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!ready) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!canvas || !section || !pin) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // High-density mobile screens can otherwise allocate an enormous canvas.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      currentFrameRef.current = -1; // force redraw
      renderFrame(frameStateRef.current.frame);
    }

    function renderFrame(raw: number) {
      const index = Math.round(raw);
      if (index === currentFrameRef.current) return;
      const img = imagesRef.current[index];
      if (!img || !ctx || !canvas) return;

      currentFrameRef.current = index;

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const canvasRatio = cw / ch;
      const imgRatio = iw / ih;

      let sx = 0, sy = 0, sw = iw, sh = ih;
      if (imgRatio > canvasRatio) {
        sw = ih * canvasRatio;
        sx = (iw - sw) / 2;
      } else {
        sh = iw / canvasRatio;
        sy = (ih - sh) / 2;
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }

    function scheduleRender(raw: number) {
      pendingFrameRef.current = raw;
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        renderFrame(pendingFrameRef.current);
      });
    }

    resizeCanvas();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 150);
    };
    window.addEventListener("resize", onResize);

    const gctx = gsap.context(() => {
      gsap.set(frameStateRef.current, { frame: 0 });

      gsap.to(frameStateRef.current, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        onUpdate: () => scheduleRender(frameStateRef.current.frame),
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: reducedMotion ? "+=40%" : "+=250%",
          scrub: reducedMotion ? false : 2,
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
  }, [ready, reducedMotion]);

  const progress = Math.min(100, Math.round((loaded / TOTAL_FRAMES) * 100));

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="hero-section relative w-full"
      style={{ height: reducedMotion ? "140vh" : "350vh" }}
    >
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden"
        style={{ background: "#0e0b08" }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{ width: "100%", height: "100%", display: "block" }}
        />

        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(43,23,16,0.16)_100%)]" />

        <div className="hero-story pointer-events-none absolute inset-0 z-20" aria-hidden="true">
          <div className="hero-beat hero-beat-intro">
            <p className="label-text">VELORA COFFEE</p>
            <h1>Coffee for<br />quiet rituals.</h1>
          </div>
          <div className="hero-beat hero-beat-middle">
            <p className="label-text">SIGNATURE ROAST</p>
            <h2>Bright. Smooth.<br />Beautifully balanced.</h2>
          </div>
          <div className="hero-beat hero-beat-end">
            <p className="label-text">DISCOVER THE ROAST</p>
            <span className="hero-scroll-mark">↓</span>
          </div>
        </div>

        {!ready && (
          <div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center"
            style={{ background: "#faf7f1" }}
          >
            <p className="font-serif text-lg tracking-wide" style={{ color: "#4a2c1a" }}>
              Brewing the Film Sequence
            </p>
            <div className="mt-4 h-px w-40" style={{ background: "rgba(74,44,26,0.14)" }} />
            <p className="mt-3 text-xs font-semibold tracking-[0.2em]" style={{ color: "#b88a44" }}>
              {progress}%
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
