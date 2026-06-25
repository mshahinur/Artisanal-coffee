(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/HeroCompare.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroCompare
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function HeroCompare({ frames, label, labelSub }) {
    _s();
    const TOTAL = frames.length;
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pinRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const imagesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const frameStateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        frame: 0
    });
    const currentFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pendingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroCompare.useEffect": ()=>{
            let cancelled = false;
            imagesRef.current = new Array(TOTAL).fill(null);
            let count = 0;
            frames.forEach({
                "HeroCompare.useEffect": (src, i)=>{
                    const img = new Image();
                    img.decoding = "async";
                    img.src = src;
                    img.onload = img.onerror = ({
                        "HeroCompare.useEffect": ()=>{
                            if (cancelled) return;
                            imagesRef.current[i] = img;
                            count++;
                            setLoaded(count);
                            if (count === Math.min(20, TOTAL)) setReady(true);
                        }
                    })["HeroCompare.useEffect"];
                }
            }["HeroCompare.useEffect"]);
            return ({
                "HeroCompare.useEffect": ()=>{
                    cancelled = true;
                }
            })["HeroCompare.useEffect"];
        }
    }["HeroCompare.useEffect"], [
        frames,
        TOTAL
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroCompare.useEffect": ()=>{
            if (!ready) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const canvas = canvasRef.current;
            const section = sectionRef.current;
            const pin = pinRef.current;
            if (!canvas || !section || !pin) return;
            const ctx = canvas.getContext("2d", {
                alpha: false
            });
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
            function render(raw) {
                const i = Math.round(raw);
                if (i === currentFrameRef.current) return;
                const img = imagesRef.current[i];
                if (!img?.complete || !img.naturalWidth || !ctx || !canvas) return;
                currentFrameRef.current = i;
                const cw = window.innerWidth, ch = window.innerHeight;
                const iw = img.naturalWidth, ih = img.naturalHeight;
                const cr = cw / ch, ir = iw / ih;
                let sx = 0, sy = 0, sw = iw, sh = ih;
                if (ir > cr) {
                    sw = ih * cr;
                    sx = (iw - sw) / 2;
                } else {
                    sh = iw / cr;
                    sy = (ih - sh) / 2;
                }
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";
                ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
            }
            function schedule(raw) {
                pendingRef.current = raw;
                if (rafRef.current !== null) return;
                rafRef.current = requestAnimationFrame({
                    "HeroCompare.useEffect.schedule": ()=>{
                        rafRef.current = null;
                        render(pendingRef.current);
                    }
                }["HeroCompare.useEffect.schedule"]);
            }
            resizeCanvas();
            let t;
            const onResize = {
                "HeroCompare.useEffect.onResize": ()=>{
                    clearTimeout(t);
                    t = setTimeout(resizeCanvas, 150);
                }
            }["HeroCompare.useEffect.onResize"];
            window.addEventListener("resize", onResize);
            const gctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "HeroCompare.useEffect.gctx": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(frameStateRef.current, {
                        frame: 0
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(frameStateRef.current, {
                        frame: TOTAL - 1,
                        ease: "none",
                        onUpdate: {
                            "HeroCompare.useEffect.gctx": ()=>schedule(frameStateRef.current.frame)
                        }["HeroCompare.useEffect.gctx"],
                        scrollTrigger: {
                            trigger: section,
                            start: "top top",
                            end: "+=300%",
                            scrub: 1,
                            pin: pin,
                            anticipatePin: 1,
                            invalidateOnRefresh: true
                        }
                    });
                }
            }["HeroCompare.useEffect.gctx"], section);
            return ({
                "HeroCompare.useEffect": ()=>{
                    window.removeEventListener("resize", onResize);
                    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
                    gctx.revert();
                }
            })["HeroCompare.useEffect"];
        }
    }["HeroCompare.useEffect"], [
        ready,
        TOTAL
    ]);
    const progress = Math.min(100, Math.round(loaded / TOTAL * 100));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: "relative w-full",
        style: {
            height: "400vh"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-6 left-1/2 z-50 -translate-x-1/2 pointer-events-none",
                style: {
                    position: "sticky"
                }
            }, void 0, false, {
                fileName: "[project]/components/HeroCompare.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: pinRef,
                className: "relative h-screen w-full overflow-hidden",
                style: {
                    background: "#0e0b08"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        className: "absolute inset-0",
                        style: {
                            width: "100%",
                            height: "100%",
                            display: "block"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/HeroCompare.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute top-6 left-6 z-20 rounded-xl px-4 py-2",
                        style: {
                            background: "rgba(74,44,26,0.75)",
                            backdropFilter: "blur(8px)"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-serif text-sm font-semibold tracking-widest",
                                style: {
                                    color: "#fffdf7"
                                },
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/HeroCompare.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 text-xs tracking-wide",
                                style: {
                                    color: "rgba(255,253,247,0.6)"
                                },
                                children: labelSub
                            }, void 0, false, {
                                fileName: "[project]/components/HeroCompare.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroCompare.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    !ready && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 z-30 flex flex-col items-center justify-center",
                        style: {
                            background: "#faf7f1"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-serif text-lg tracking-wide",
                                style: {
                                    color: "#4a2c1a"
                                },
                                children: "Loading frames…"
                            }, void 0, false, {
                                fileName: "[project]/components/HeroCompare.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 h-px w-40",
                                style: {
                                    background: "rgba(74,44,26,0.14)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/HeroCompare.tsx",
                                lineNumber: 155,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-xs font-semibold tracking-[0.2em]",
                                style: {
                                    color: "#b88a44"
                                },
                                children: [
                                    progress,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroCompare.tsx",
                                lineNumber: 156,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroCompare.tsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroCompare.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/HeroCompare.tsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
_s(HeroCompare, "ajYS2Tk6hN2F/ajDqBHvcD6Nof4=");
_c = HeroCompare;
var _c;
__turbopack_context__.k.register(_c, "HeroCompare");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_HeroCompare_tsx_14jql8o._.js.map