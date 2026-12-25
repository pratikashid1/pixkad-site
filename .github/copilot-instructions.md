# Project Rules

Pixkad is a Shopify design agency. This is a Next.js site. The header, footer, hero, stats and stages sections already exist.

## How to work

- Build only the section named in the prompt. Do not restyle other sections.
- Read the existing code first and reuse its font, styling method, breakpoints and folder structure.
- TypeScript. Use framer-motion (or motion if already installed) and lucide-react. Install nothing else.
- One component per section in components/sections/, copy and data in data/.
- Add new sections to the home page after the stages section, in the order they are requested.
- Implement every measurement and animation listed. Do not simplify or replace them with a plain fade.

## Reference images

- Pixel values are for a 1280px wide window. Center content with max-widths on larger screens.
- An attached image shows LAYOUT, SPACING and STYLE only. Never copy its text, logos, names, reviews or awards.
- Use exactly the copy written in the prompt.

## Design tokens

- Dark background #070707, card #0f0f0f, card border #1c1c1c
- Light background #fdfdfd, light card #f3f3f3, dark text #111
- Muted text #6e6e6e, red #ee3524, purple #753cf6, yellow #fdd535
- Headings weight 500, centered unless stated

## Quality

- Desktop 1024px and up, tablet 768-1023px, mobile below 768px.
- Animate transform and opacity where possible. Respect prefers-reduced-motion.
- No horizontal scroll (overflow-x: clip). No hydration or console errors.
- Run the build and fix all errors before finishing.
