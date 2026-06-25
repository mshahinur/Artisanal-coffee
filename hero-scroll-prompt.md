# Cinematic Scroll Hero — Reusable Prompt

## Copy-paste prompt

```
Build a full-screen cinematic scroll hero section using Next.js 14+ App Router,
TypeScript, Tailwind CSS, and GSAP ScrollTrigger.

Frames are in /public/frames. Run the manifest generator script to detect them automatically.

## Structure

- /components/HeroSequence.tsx  — the hero component
- /lib/frameManifest.ts         — auto-generated array of frame paths
- /scripts/generate-frames.mjs  — scans /public/frames and writes the manifest

## Hero behavior

- Full-screen HTML5 Canvas rendering with object-fit cover behavior
- Section height: 450vh (100vh pinned view + 350vh of scroll travel)
- Pin only the inner div — use the outer section as the ScrollTrigger anchor
- GSAP ScrollTrigger: scrub: 1.5, end: "+=350%", anticipatePin: 1, invalidateOnRefresh: true
- Map scroll progress directly to frame index using gsap.to() with ease: "none"
- RAF-batched rendering — skip redraw if frame index hasn't changed
- imageSmoothingEnabled: true, imageSmoothingQuality: "high" on canvas context
- alpha: false on canvas context for better performance
- Full devicePixelRatio (no cap) for sharp retina rendering
- Debounced resize handler (150ms) that resets canvas dimensions and redraws

## Canvas draw logic (object-fit cover)

  const canvasRatio = viewportW / viewportH
  const imgRatio = img.naturalWidth / img.naturalHeight

  if imgRatio > canvasRatio:
    sw = img.naturalHeight * canvasRatio
    sx = (img.naturalWidth - sw) / 2
  else:
    sh = img.naturalWidth / canvasRatio
    sy = (img.naturalHeight - sh) / 2

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, viewportW, viewportH)

## Loading

- Preload first 20 frames immediately, load the rest 100ms later in background
- Show a centered loading screen until 20 frames are ready
- Display load progress as a percentage
- No animation plays until minimum frames are ready

## No text overlays in the hero

Keep the hero as pure canvas animation only.
Text, brand name, and CTAs go in separate sections below.

## Static export compatibility

- No server-side APIs at runtime
- next.config: output: "export", images: { unoptimized: true }
- All frame paths come from the static manifest array

## Performance rules

- Never re-render a frame already on screen (track currentFrameIndex)
- Never resize canvas on scroll events — only on window resize (debounced)
- Keep all GSAP logic outside React state to avoid re-renders
- Clean up GSAP context and cancel pending RAF on unmount
```

---

## Key numbers cheat sheet

| Setting | Value | Why |
|---|---|---|
| Section height | `450vh` | **Most common bug if wrong** — 100vh view + 350vh scroll room |
| scrub | `1.5` | smooth inertia feel |
| end | `+=350%` | cinematic slow reveal |
| Min frames for smooth scroll | `100+` | below this feels choppy |
| Ideal frame count | `210` | 10s video at 21fps |
| Target frame width | `1920px` | sharp but fast to decode |
| Preload threshold | `20 frames` | show animation before fully loaded |

## Frame preparation checklist

- [ ] Extract frames from the original video file (not from a GIF)
- [ ] Minimum resolution: 1920×1080
- [ ] Format: JPG at quality 85-90, or WebP at quality 85
- [ ] Frame count: 100+ minimum, 210 ideal
- [ ] Resize to 1920px width using sharp after export
- [ ] Run manifest generator after adding or changing frames

## Manifest generator script

`/scripts/generate-frames.mjs`:

```js
import { readdirSync, writeFileSync } from "fs";

const files = readdirSync("public/frames")
  .filter(f => f.match(/\.(jpg|jpeg|webp|png)$/i))
  .sort((a, b) => {
    const na = parseInt(a.match(/(\d+)/)?.[1] ?? "0");
    const nb = parseInt(b.match(/(\d+)/)?.[1] ?? "0");
    return na - nb;
  });

const paths = files.map(f => `  "/frames/${f}"`).join(",\n");
writeFileSync(
  "lib/frameManifest.ts",
  `// Auto-generated — do not edit by hand.\nexport const framePaths: string[] = [\n${paths}\n];\n`
);

console.log(`Generated manifest with ${files.length} frames.`);
```

`package.json`:
```json
"scripts": {
  "prebuild": "node scripts/generate-frames.mjs",
  "build": "next build"
}
```

## How to use for a new project

1. Drop frames into `/public/frames`
2. Paste the prompt above and add your brand/color/content details at the end
3. Run `node scripts/generate-frames.mjs` after any frame changes
