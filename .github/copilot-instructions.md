# Pixkad: project rules

## What we are building
An original marketing website for Pixkad, a Shopify store design and development agency.
Dark, confident, motion-rich. Never copy another company's logo, text, images or code.

## Stack
Next.js 16 (App Router, `src/`), TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis, lucide-react.
This Next.js version may differ from what you know. Check `node_modules/next/dist/docs/` before using an unfamiliar API.

## Code rules
- Server Components by default. Add "use client" only where there is state, events or animation.
- Import gsap, ScrollTrigger, SplitText and useGSAP only from `@/lib/gsap`.
- Animate inside `useGSAP(..., { scope: ref })`. Wrap motion in `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`.
- Content must be fully visible when JavaScript animation does not run.
- Animate only transform and opacity (plus SVG stroke drawing). Use CSS `position: sticky` instead of pinning, except in Showcase.
- Never put `overflow: hidden` on an ancestor of a sticky element.
- Tailwind v4: there is no tailwind.config file. Colours live in `@theme` in `globals.css` (`bg-ink`, `text-mist`, `bg-brand`).
- Company facts, lists and numbers come from `@/content/site`; short headings may live in the component. Never invent clients, reviews, awards or statistics.
- Build mockups and charts with HTML, CSS and inline SVG. No remote images. No new dependencies without asking.
- lucide-react has no brand icons (Instagram, LinkedIn, X, Behance). Use text or your own inline SVG.
- Use `@/components/ui/FillButton` for call-to-action links. Size it with `sizeClassName`. It sets `relative`, so to fix or absolutely place it, wrap it in a positioned div.
- One component per file: `src/components/layout/` for header and footer, `src/components/sections/` for page sections.

## Design system
- Background `ink`; cards `surface`, 1px `line` border, radius 24px.
- Headings: weight 500, line-height 1.05, tight tracking, centred unless a prompt says otherwise.
- Body text: `text-mist`, max width about 60 characters.
- Section spacing: `py-20` mobile, `py-32` desktop. Content max width 1200px.
- Motion: 0.6 to 1s, `power3.out`. Loops are slow and subtle.

## Quality bar
- Works at 360, 768, 1280 and 1920px with no horizontal scrollbar.
- Semantic HTML, keyboard reachable, visible focus, decorative visuals `aria-hidden`.
- After every task run `npm run lint` and `npm run build`, and fix every error before you finish.
- Write complete files. No TODOs, no "rest of code here".
