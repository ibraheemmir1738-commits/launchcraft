# LaunchCraft — Design Ideas

## Chosen Approach: Obsidian Agency

**Design Movement:** Dark Luxury / Obsidian Minimalism — inspired by high-end financial and creative studios. Think Stripe meets a boutique creative agency.

**Core Principles:**
1. Deep black and charcoal backgrounds with layered depth — no flat surfaces
2. Single accent color (electric violet/purple) used sparingly for maximum impact
3. Generous whitespace and breathing room — premium feels unhurried
4. Every element earns its place — no decorative noise

**Color Philosophy:**
- Background: `#080808` (near-black) and `#0f0f0f` (section alternation)
- Card surfaces: `#141414` / `#1a1a1a` with subtle border `rgba(255,255,255,0.06)`
- Accent: `oklch(0.65 0.28 295)` — electric violet-purple
- Glow: `oklch(0.65 0.28 295 / 0.15)` for ambient lighting effects
- Text: `#f5f5f5` (primary), `#a0a0a0` (secondary), `#666` (muted)

**Layout Paradigm:**
- Asymmetric hero: headline left-aligned, mockup right — not centered
- Section alternation: full-bleed dark vs slightly lighter charcoal
- Cards use a subtle left-border accent instead of uniform rounded corners
- Pricing cards use vertical stacking with a featured card elevated via scale + glow

**Signature Elements:**
1. Purple glow orbs as ambient background lighting (CSS radial gradients)
2. Thin horizontal rule separators with gradient fade
3. Glassmorphism cards: `backdrop-blur` + semi-transparent background + subtle border

**Interaction Philosophy:**
- Hover states reveal depth: cards lift with `translateY(-4px)` + shadow intensification
- CTAs pulse subtly on idle to draw attention
- Navigation links underline from center outward

**Animation:**
- Scroll-triggered fade-up for section entries (framer-motion, 0.5s ease-out)
- Staggered children in grids (30ms delay per item)
- Hero headline: word-by-word reveal on load
- Number counters animate on scroll into view

**Typography System:**
- Display: `Syne` (bold, geometric, premium feel) — headings
- Body: `DM Sans` (clean, readable, modern) — body text and UI
- Mono: `JetBrains Mono` — for code snippets or technical details
- Scale: 64px hero → 48px h1 → 36px h2 → 24px h3 → 16px body
