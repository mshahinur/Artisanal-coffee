# Ultra-Premium Coffee Scrollytelling Landing Page

Create an ultra-premium cinematic one-page scrollytelling landing page for a premium coffee product brand.

Use **Next.js 14+**, **TypeScript**, **Tailwind CSS**, and **GSAP**.

The site must work perfectly for static deployment such as **Netlify**, **Vercel static export**, or similar hosting.

---

## ASSET SETUP

The only assets provided are sequential animation frames located in:

```txt
/public/frames
```

There are around **210 frames** extracted from a 10-second cinematic coffee product reveal video.

Automatically detect and sort all frames numerically.

Example frame names may be:

```txt
frame_0001.png
frame_0002.png
frame_0003.png
...
```

or similar.

Do not require any other images or videos.

The frame sequence must be used as the main visual storytelling engine.

---

## WEBSITE DETAILS

Use the following website content. Make the content easy to edit later.

```txt
Brand Name: Velora Coffee
Product Name: Signature Roast
Hero Headline: Crafted for the Quiet Moments
Hero Tagline: A premium roast made for focus, warmth, and depth.
Story Message: From rich roasted beans to a smooth aromatic finish, every cup is designed to feel intentional.

Feature 1: Small-Batch Roasted
Feature 2: Rich Aromatic Flavor
Feature 3: Premium Specialty Beans

CTA Headline: Taste the Moment Before the World Wakes Up
CTA Message: Bring home a coffee experience that feels calm, rich, and beautifully crafted.
Primary Button Text: Explore the Roast
```

---

## VISUAL IDENTITY

Create a clean **white-theme luxury coffee website**.

Design language:

- Warm white and cream background
- Premium coffee brown accents
- Soft beige gradients
- Elegant editorial typography
- Calm luxury spacing
- Modern specialty coffee brand aesthetic
- Refined commercial product photography feel

Avoid dark perfume-style visuals.

The website should feel like:

- Premium coffee campaign
- Luxury café brand
- Modern e-commerce hero page
- Clean Apple-style product storytelling
- Editorial magazine layout

---

## COLOR DIRECTION

Use a warm premium coffee palette:

```txt
Background: #FAF7F1
Secondary Background: #F3E8D7
Text: #1E1712
Muted Text: #6F5A48
Coffee Brown: #4A2C1A
Espresso: #2B1710
Gold Accent: #B88A44
Cream: #FFFDF7
Border: rgba(74, 44, 26, 0.14)
```

Use gradients such as:

```txt
cream → warm beige
soft gold glow
coffee brown radial glow
subtle vignette around canvas
```

---

## TYPOGRAPHY

Use premium editorial typography.

Suggested style:

- Large refined serif or elegant display font for headings
- Clean sans-serif for body text
- High contrast between headline and supporting copy
- Generous letter spacing for small labels

The typography should feel premium, calm, and handcrafted.

---

## HERO SCROLL ENGINE

Build a full-screen pinned hero section that plays the 210-frame sequence using **HTML5 Canvas**.

Use **GSAP + ScrollTrigger**.

Important behavior:

- Use the unpinned parent container `#hero-section` as the ScrollTrigger anchor.
- Pin only the internal animation layer.
- This ensures accurate scroll progress tracking.
- Preload all frames before playback starts.
- Show a minimal loading state while frames are loading.

Loading text:

```txt
Brewing the Film Sequence
```

---

## FRAME ANIMATION BEHAVIOR

Map scroll progress directly to frame progression.

Requirements:

- Automatically detect total frame count from `/public/frames`
- Sort frames numerically
- Render frames smoothly using canvas
- Scrub animation smoothly
- Use an inertia feel around `2` to `2.5` seconds
- Prevent frame flicker
- Prevent canvas stretching
- Maintain object proportions
- Use `requestAnimationFrame` where needed
- Draw each frame using `object-fit: cover` behavior
- Support desktop and mobile resizing

Pinned scroll duration:

```txt
350% scroll distance
```

The scroll should feel cinematic and slow enough for the user to experience the product reveal.

---

## INITIAL HERO STATE

At the very top of the page before scrolling begins:

Display a static centered brand overlay:

```txt
Velora Coffee
```

Style:

- Centered vertically and horizontally
- Elegant serif type
- Coffee brown text
- Small gold divider line below
- Soft cream blur behind text
- Subtle shadow for readability

When the user begins scrolling:

- The brand text should fade and slide upward
- The frame sequence should continue smoothly
- The storytelling overlays should begin later, not immediately

---

## SCROLL TEXT OVERLAYS

During the pinned frame animation, show cinematic storytelling overlays directly over the canvas.

Start text timing around:

```txt
Frame 30
Approximately 15% scroll progress
```

Text sequence:

### 1. Hero Headline

```txt
Crafted for the Quiet Moments
```

Animation:

- Slide from top
- Slight blur to sharp
- Fade in
- Fade out before next message

### 2. Hero Tagline

```txt
A premium roast made for focus, warmth, and depth.
```

Animation:

- Slide from right
- Smooth opacity reveal
- Subtle coffee-brown shadow
- Fade out before next message

### 3. Story Message

```txt
From rich roasted beans to a smooth aromatic finish, every cup is designed to feel intentional.
```

Animation:

- Slide from bottom
- Slight scale up
- Fade in and out smoothly

Only one message group should be dominant at a time.

Text must never appear as a static section below the hero. It must be layered over the canvas animation.

---

## TEXT LEGIBILITY

Because the animation frames may be bright, keep the text readable with:

- Soft cream glass panel behind text
- Subtle backdrop blur
- Coffee-brown drop shadow
- Radial beige glow behind typography
- Light vignette near the edges
- Semi-transparent gradient overlay on the canvas

The text should feel integrated with the cinematic scene, not pasted on top.

---

## HERO LAYOUT DETAILS

Hero canvas:

- Full viewport width
- Full viewport height
- Centered product composition
- Responsive across desktop, tablet, and mobile
- Do not crop the main product too aggressively

Overlay style:

- Use `pointer-events-none` for text layers
- Keep CTA buttons outside the pinned hero unless necessary
- Maintain clean premium spacing

---

## SECTION LAYOUT AFTER HERO

After the hero animation ends, build refined editorial sections.

Do not use `min-h-screen` for all sections.

Use tighter vertical spacing:

```txt
py-24
py-28
py-32
```

Use centered containers:

```txt
max-w-6xl mx-auto px-6
```

Avoid large empty gaps.

Add subtle transitions between sections:

- thin beige divider lines
- soft gold glow gradients
- coffee bean dust particles
- cream-to-beige background transitions

---

## BRAND STORY SECTION

Create a refined story section after the hero.

Content:

```txt
Every roast begins with patience.

Velora Coffee is crafted for people who treat coffee as more than a drink. It is a pause, a reset, and a ritual. Our Signature Roast brings together deep aroma, smooth texture, and a warm finish designed for slow mornings, focused work, and quiet evenings.
```

Layout:

- Two-column desktop layout
- Left side: large editorial headline
- Right side: paragraph copy
- Add small label: `THE ROAST`
- Use subtle gold line accents

---

## FEATURE SECTION

Create a premium feature section using soft glassmorphism cards.

Cards should contain:

### Feature 1

```txt
Small-Batch Roasted
```

Description:

```txt
Roasted in controlled batches to preserve depth, balance, and consistency.
```

### Feature 2

```txt
Rich Aromatic Flavor
```

Description:

```txt
A warm aroma with notes of cocoa, toasted nuts, and soft caramel.
```

### Feature 3

```txt
Premium Specialty Beans
```

Description:

```txt
Selected for smooth body, clean finish, and a naturally refined taste.
```

Card style:

- Cream translucent glass
- Subtle coffee-brown border
- Soft gold corner accents
- Warm shadow
- Gentle hover lift
- Premium editorial card spacing

Animation:

- Staggered GSAP reveal
- Scale from `0.96` to `1`
- Slide upward slightly
- Fade in smoothly

---

## PRODUCT DETAILS SECTION

Create a refined coffee product information section.

Use this layout:

### Aroma

```txt
Warm, rich, and comforting with roasted depth.
```

### Flavor

```txt
Balanced notes of cocoa, toasted nuts, and soft caramel.
```

### Finish

```txt
Smooth, clean, and lingering without bitterness.
```

### Best For

```txt
Morning focus, slow work sessions, and calm evening rituals.
```

Design:

- Editorial grid
- Large numbers or small labels
- Thin divider lines
- Cream background
- Coffee-brown typography
- Premium spacing

---

## CINEMATIC FRAME SECTION OPTIONAL REUSE

After the main hero, do not replay the full 210-frame animation again.

However, the design may reuse the final frame as a subtle visual background if technically simple.

If using a frame as background:

- Use the final detected frame
- Render it softly
- Add blur or low opacity
- Do not require a separate image file

---

## CTA SECTION

End the page with a dramatic but clean final CTA section.

Content:

```txt
Taste the Moment Before the World Wakes Up

Bring home a coffee experience that feels calm, rich, and beautifully crafted.

Explore the Roast
```

Layout:

- Centered headline
- Supporting message
- Primary button
- Soft radial gold glow behind headline
- Cream background with warm coffee vignette

Button design:

- Coffee brown or gold fill
- Cream text
- Smooth hover animation
- Slight lift on hover
- Subtle luxury corner accents
- Button text must never be empty

---

## GSAP ANIMATION REQUIREMENTS

Use GSAP for:

- Hero frame scroll animation
- Brand intro fade/slide
- Text overlay sequence
- Story section reveal
- Feature card stagger animation
- CTA entrance animation

Use `ScrollTrigger` correctly.

Clean up GSAP animations on component unmount.

Use `gsap.context()` in React components.

Register `ScrollTrigger` only on client side.

---

## NEXT.JS STRUCTURE

Use App Router.

Suggested structure:

```txt
/app
  /page.tsx
  /layout.tsx
  /globals.css

/components
  /HeroSequence.tsx
  /StorySection.tsx
  /FeatureSection.tsx
  /ProductDetails.tsx
  /CTASection.tsx

/lib
  /frames.ts
```

Keep the implementation clean and production-ready.

---

## FRAME DETECTION TECHNIQUE

Because the app is statically exported, do not rely on server-side filesystem APIs at runtime.

Recommended approach:

- Use a simple client-side frame manifest fallback
- Or create a script that generates a frame list from `/public/frames`
- Or provide a small build-time utility to detect frames before export

Preferred solution:

Create a Node script:

```txt
/scripts/generate-frames.mjs
```

This script should scan:

```txt
/public/frames
```

Then generate:

```txt
/lib/frameManifest.ts
```

The manifest should export an array of frame paths sorted numerically.

Example:

```ts
export const framePaths = [
  "/frames/frame_0001.png",
  "/frames/frame_0002.png",
  "/frames/frame_0003.png"
];
```

Add this script to `package.json`:

```json
{
  "scripts": {
    "prebuild": "node scripts/generate-frames.mjs",
    "build": "next build"
  }
}
```

The final site should use this manifest for frame loading.

---

## STATIC DEPLOYMENT REQUIREMENTS

Configure `next.config.js`:

```js
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
```

Make sure:

- No server-only APIs are required at runtime
- No dynamic image optimization is required
- Site works after static export
- All frame paths resolve correctly from `/public/frames`

---

## RESPONSIVE REQUIREMENTS

Desktop:

- Full cinematic hero
- Large editorial typography
- Wide content layout

Tablet:

- Keep canvas centered
- Reduce text size
- Stack sections where needed

Mobile:

- Keep hero full height
- Avoid tiny text
- Ensure product remains visible
- Use simpler overlay positioning
- Reduce heavy particle effects if needed
- Maintain smooth scroll performance

---

## PERFORMANCE REQUIREMENTS

Optimize for 210 frames.

Requirements:

- Preload frames efficiently
- Show loading state until enough frames are ready
- Avoid layout shift
- Use canvas instead of rendering many images
- Use image cache
- Resize canvas only when needed
- Use debounced resize handler
- Avoid unnecessary React re-renders during scroll
- Keep GSAP updates outside React state where possible

Optional:

- Start playback after the first 20 frames load
- Continue loading the rest in background
- But avoid flicker or missing frames

---

## IMPORTANT RULES

- The frame sequence must be the primary storytelling engine.
- Do not require any assets besides `/public/frames`.
- Do not create a generic template layout.
- The hero must feel like a cinematic coffee product film controlled by scroll.
- The website must use a white luxury coffee theme, not a dark theme.
- Sections below the hero must feel premium, warm, editorial, and complete.
- Avoid large empty black gaps.
- Make it feel like a real premium coffee campaign landing page.
- Prioritize smoothness, polish, and commercial quality.
