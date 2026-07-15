# Premium Redesign — Arthix Media Works

A complete visual language overhaul from the current purple/magenta/coral SaaS-style design to a monochrome editorial luxury aesthetic as defined in DESIGN.md v2.0.

---

## Design Audit — Current State vs. DESIGN.md

### 🔴 Critical Misalignments

#### 1. Color System — **Complete conflict**

| Element | Current | DESIGN.md |
|---------|---------|-----------|
| Background Primary | `#0B0713` (purple-tinted) | `#080808` (pure near-black) |
| Background Secondary | `#151022` (purple-tinted) | `#101010` (neutral dark) |
| Surface | `#211730` (purple) | `#141414` (neutral) |
| Elevated | `#2A1E3D` (purple) | `#1A1A1A` (neutral) |
| Text Primary | `#FFFFFF` | `#FAFAFA` |
| Text Secondary | `#C7C2D4` (purple-tinted) | `#B3B3B3` (neutral grey) |
| Text Muted | `#9189A6` (purple-tinted) | `#737373` (neutral grey) |
| Text Disabled | `#655D77` (purple-tinted) | `#525252` (neutral grey) |
| Primary Accent | `#7A3EF2` (purple) | `#FF7A45` (orange, sparse) |
| Secondary | `#D54A8A` (magenta) | `#B66DFF` (purple, ambient only) |
| Third color | `#FF8A4D` (coral) | None — removed |

**Why this matters:** The entire current palette reads as a colorful SaaS/startup product. DESIGN.md mandates 90% black/white/grey with 10% accent color. The purple-tinted backgrounds create a "neon" atmosphere that directly contradicts the minimal, monochrome, editorial luxury direction.

#### 2. Gradients — **Violates "No visible gradients"**

- `.gradient-text` uses a 3-color rainbow gradient (`coral → magenta → purple`)
- `.gradient-brand` uses the same 3-color gradient on surfaces
- Primary buttons use `gradient-brand` as background
- Submit button uses `gradient-brand`
- GlowCard uses gradient border overlay
- Process timeline uses `gradient-brand` for the connecting line
- Hero heading uses `gradient-text` on "Seen, Trusted"

DESIGN.md says: *"Avoid visible gradients. Gradients should be felt. Not noticed."* The current gradients are loud and visible — the opposite of the spec.

#### 3. Glow Effects — **Excessive decoration**

- `.glow-purple` with `box-shadow: 0 0 40px rgba(122, 62, 242, 0.15)`
- `.glow-brand` with dual purple/magenta box-shadows
- GlowCard hover uses `0_0_40px_rgba(122,62,242,0.1)` shadow
- Primary buttons have `0_0_20px_rgba(122,62,242,0.3)` shadow at rest and `0_0_30px_rgba(122,62,242,0.5)` on hover
- Process step circles hover with `0_0_30px_rgba(122,62,242,0.15)` shadow

DESIGN.md says: *"No bright glowing objects."* Cards should have *"Tiny shadow"* and hover should be *"Slight lift. Border illumination. Nothing more."*

#### 4. Glass Effects — **Too prominent**

- `.glass` with `blur(20px)` and visible background
- `.glass-strong` with `blur(30px)` — used on the scrolled navbar
- Secondary buttons use the `.glass` class

DESIGN.md says: *"❌ Glassmorphism everywhere"* in the Things to Avoid section. The navigation should be *"Blurred, Transparent"* but the glass effects should be much more subtle.

#### 5. Hero Background — **Too busy**

The canvas-based animated gradient mesh with 3 colored orbs (purple, magenta, coral) creates a colorful, busy background. DESIGN.md requires: *"Almost entirely black. Layered with: Noise, Vignette, Grid, Subtle radial light, Very slow ambient movement. No busy backgrounds."*

The hero background should use extremely subtle ambient lighting with orange (#FF7A45) and soft purple (#B66DFF) — barely perceptible, not visible colored orbs.

#### 6. Typography — **Conflicting application**

Fonts are correct (Space Grotesk, Inter, IBM Plex Sans), but the application conflicts with DESIGN.md:
- Hero text at `5.5rem` max is within range but uses gradient-text styling which is wrong
- Section headings use gradient-text (rainbow colored) which violates the monochrome rule
- No IBM Plex Sans is actually used for numbers
- Selection color uses purple instead of the new accent color

#### 7. Components — **Wrong aesthetic**

**GlowCard:** Uses gradient border glow on hover, 20px border-radius. DESIGN.md says cards should be *"Matte finish. Dark surfaces. Thin border. Tiny shadow. Large padding. Rounded corners 18–20px."* — border radius is fine, but the glowing gradient overlay must go. Hover should be *"Slight lift. Border illumination."*

**MagneticButton:** Primary variant uses `gradient-brand` — a visible rainbow gradient. DESIGN.md says: *"Dark button. Orange glow on hover. Soft elevation. Tiny scale."* Secondary should be *"Ghost. Thin border. No gradients."*

**SectionHeading:** Has a `gradient` prop that applies rainbow gradient text. No gradient text should exist per DESIGN.md.

**GradientText:** This entire component applies rainbow gradients to inline text. It should be removed or completely reworked to be a subtle accent-color text.

#### 8. Motion — **Mostly acceptable but needs tuning**

Current animations use `fade-up`, `blur`, `scale` which are in DESIGN.md's preferred list. But:
- Hero canvas orb animation is too active (3 moving colored orbs)
- Process timeline uses `gradient-brand` for the animated line
- No cursor spotlight effect implemented
- No film grain/texture properly implemented (current noise SVG is acceptable but needs tuning)

#### 9. Missing Premium Details

Per DESIGN.md, these are absent:
- Fine film grain (SVG noise exists but may need density adjustment)
- Proper vignette
- Subtle background grid
- Cursor spotlight (opacity below 5%, very large blur)
- Reading progress indicator
- Ambient lighting (orange behind hero, purple behind logo)
- Proper matte surface treatment
- No IBM Plex Sans used for numbers

---

## Proposed Changes

### Component 1: Design Tokens & Global Styles

#### [MODIFY] [globals.css](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/app/globals.css)

Complete overhaul of all design tokens:
- Replace all purple-tinted background colors with neutral near-black values from DESIGN.md
- Replace text colors with neutral greys
- Replace primary accent from purple to orange `#FF7A45`
- Replace secondary accent to soft purple `#B66DFF` (ambient-only)
- Remove `gradient-text` and `gradient-brand` utility classes
- Remove `.glass-strong` — replace with subtler treatment
- Add proper vignette utility
- Add film grain at 2-6% opacity
- Update scrollbar colors to neutral grey
- Update selection color to accent orange
- Update focus-visible to accent orange
- Increase section spacing for more dramatic whitespace
- Add cursor spotlight CSS
- Add reading progress bar styles

---

### Component 2: Buttons

#### [MODIFY] [magnetic-button.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/magnetic-button.tsx)

- Primary: Dark background (`#141414`), subtle border, white text. On hover: orange `#FF7A45` glow (`box-shadow`), slight scale up (`1.02`), border illumination
- Secondary: Ghost/transparent, thin `rgba(255,255,255,0.08)` border, no background. On hover: border brightens to `rgba(255,255,255,0.15)`
- Remove all gradient backgrounds
- Remove purple glow shadows
- Reduce border-radius from 14px to fit the 18-20px card system (use ~12px for buttons, slightly smaller than cards)

---

### Component 3: Cards

#### [MODIFY] [glow-card.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/glow-card.tsx)

- Remove gradient border glow overlay entirely
- Background: `#101010` (bg-secondary from new palette)
- Border: `rgba(255,255,255,0.08)`
- Hover: slight lift (`-translate-y-0.5`), border to `rgba(255,255,255,0.15)`, tiny shadow (`0 4px 20px rgba(0,0,0,0.3)`)
- No purple glow, no gradient effects
- Matte finish aesthetic

---

### Component 4: Section Heading

#### [MODIFY] [section-heading.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/section-heading.tsx)

- Remove `gradient` prop entirely
- Title: Always `#FAFAFA` (text-primary)
- Increase font sizes per DESIGN.md: Section titles should be 48-64px
- Subtitle: `#B3B3B3` (text-secondary)
- Max-width for subtitle text: 700px per DESIGN.md
- More generous spacing between title and subtitle

---

### Component 5: Text Utilities

#### [DELETE] [gradient-text.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/gradient-text.tsx)

This component applies rainbow gradient text which directly violates DESIGN.md. Remove it. Replace any usage with an `AccentText` component that renders text in `#FF7A45` (used very sparingly).

#### [NEW] [accent-text.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/accent-text.tsx)

A simple inline component that renders children in the accent orange color. Used only for key emphasis words — no gradients.

---

### Component 6: Hero

#### [MODIFY] [hero.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/hero.tsx)

**Current:** Animated canvas with 3 colored orbs (purple, magenta, coral), gradient text on heading, centered layout.

**Proposed:**
- Replace canvas with CSS-only ambient lighting: one very subtle orange radial glow behind the heading area (opacity ~5%), one very subtle purple glow behind the upper area (opacity ~3%), both with large blur (200px+)
- Remove gradient-text from heading — use pure white `#FAFAFA`
- Increase heading size to 72-96px range per DESIGN.md
- Reduce subheading text to tighter copy
- Keep editorial feeling — massive type, lots of negative space
- Badge pill: remove colored dot, use muted text only
- Primary CTA: Dark button with orange accent on hover
- Secondary CTA: Ghost button with thin border
- Add very subtle vignette to the hero
- Keep scroll indicator but simplify

---

### Component 7: Social Proof

#### [MODIFY] [social-proof.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/social-proof.tsx)

- Use IBM Plex Sans for the numbers (per DESIGN.md typography spec)
- Counter numbers in `#FAFAFA` (white)
- Remove any purple-tinted colors
- Add thin top/bottom border in `rgba(255,255,255,0.08)` (keep existing)
- Increase spacing between number and label
- Labels in muted grey `#737373`

---

### Component 8: About

#### [MODIFY] [about.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/about.tsx)

- Remove all `GradientText` usage — replace with `AccentText` or just white emphasis
- Remove `bg-brand-purple/10` icon backgrounds — use `rgba(255,255,255,0.05)` or `#141414` surface
- Change icon color from purple to `#737373` (muted) with hover to `#FF7A45` (accent)
- Mission card: simplify to pure dark surface with border, no purple tint
- Values cards: neutral dark background, subtle border, no purple tints

---

### Component 9: Services

#### [MODIFY] [services.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/services.tsx)

- Remove gradient heading
- Icon containers: neutral dark surface, not purple gradient
- Icon color: muted grey, hover to accent orange
- Expand button: accent orange color, not purple
- Feature bullet dots: accent orange, not purple
- Cards: matte dark surface, no glow effects

---

### Component 10: Featured Work

#### [MODIFY] [featured-work.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/featured-work.tsx)

- Remove purple shadow on hover (`rgba(122,62,242,0.08)`)
- Hover effect: border illumination only
- Category badge: neutral styling
- Arrow icon: hover color from purple to accent orange
- Sample badge: accent orange instead of purple
- Placeholder area: neutral gradient, not purple-tinted

---

### Component 11: Why Choose

#### [MODIFY] [why-choose.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/why-choose.tsx)

- Remove gradient heading
- Icon backgrounds: neutral surface
- Icon colors: muted grey default, accent orange on card hover
- Use updated GlowCard (which will be neutral/matte by then)

---

### Component 12: Process

#### [MODIFY] [process.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/process.tsx)

- Remove `gradient-brand` from the connecting line — use accent orange `#FF7A45` or neutral white/grey
- Step circles: neutral dark background, border `rgba(255,255,255,0.08)`
- Hover: border to `rgba(255,255,255,0.15)`, remove purple glow shadow
- Icon color: muted grey, hover to accent orange
- Step numbers: IBM Plex Sans, accent orange color
- Timeline dots (mobile): accent orange instead of purple

---

### Component 13: Industries

#### [MODIFY] [industries.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/industries.tsx)

- Hover: border to `rgba(255,255,255,0.15)`, text to white, remove purple hover background
- Remove `hover:bg-brand-purple/5` — use `hover:bg-white/[0.03]`

---

### Component 14: Testimonials

#### [MODIFY] [testimonials.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/testimonials.tsx)

- Quote icon: muted grey `rgba(255,255,255,0.1)` instead of `brand-purple/30`
- Avatar circle: neutral dark gradient, not purple/magenta
- Sample badge: accent orange instead of purple
- Card: neutral dark background `#101010`, no purple tinting

---

### Component 15: FAQ

#### [MODIFY] [faq.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/faq.tsx)

- Open state border: `rgba(255,255,255,0.15)` instead of `brand-purple/20`
- Neutral backgrounds throughout

---

### Component 16: Contact CTA

#### [MODIFY] [contact-cta.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/sections/contact-cta.tsx)

- Remove gradient heading
- Phone icon: use accent orange, not purple
- Mail icon: use accent orange, not magenta
- "Book via WhatsApp" button: dark button with orange glow on hover
- Submit button: remove `gradient-brand`, use dark button `#141414` with accent border, orange glow on hover
- Remove purple box-shadows
- Error text: accent orange (for form validation)
- Success icon: accent orange
- All backgrounds: neutral dark

---

### Component 17: Navbar

#### [MODIFY] [navbar.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/layout/navbar.tsx)

- Scrolled state: more subtle backdrop blur, neutral dark translucent background (`rgba(8,8,8,0.8)`), no "glass-strong"
- CTA button: dark button, no gradient
- Mobile menu: neutral dark backgrounds
- Focus states: accent orange

---

### Component 18: Footer

#### [MODIFY] [footer.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/layout/footer.tsx)

- All colors neutral — no purple
- Background: `#080808` with border `rgba(255,255,255,0.08)`
- Social icons: neutral border, hover to accent orange or white
- Typography: use new neutral grey hierarchy

---

### Component 19: Layout

#### [MODIFY] [layout.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/app/layout.tsx)

- Update body class to use new color tokens
- Skip-to-content button: accent orange instead of purple

---

### Component 20: Constants

#### [MODIFY] [constants.ts](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/lib/constants.ts)

- No structural changes needed — content data remains the same

---

### Component 21: Premium Details (New)

#### [NEW] [cursor-spotlight.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/cursor-spotlight.tsx)

Subtle cursor-following spotlight — large radial gradient with opacity below 5%, very large blur. Desktop only. Renders at the body level. Uses `mousemove` event with requestAnimationFrame.

#### [NEW] [ambient-background.tsx](file:///c:/Users/LENOVO/Documents/Freelance/Arthix/arthix_media/src/components/ui/ambient-background.tsx)

Reusable component for ambient lighting backgrounds — replaces the canvas-based hero background. Uses CSS radial gradients with very large blur, extremely low opacity. Supports orange and purple ambient colors per DESIGN.md.

---

## Implementation Order

1. **globals.css** — Foundation: all tokens, utilities, base styles
2. **accent-text.tsx** — New component replacing gradient-text
3. **glow-card.tsx** — Card primitive (used by many sections)
4. **magnetic-button.tsx** — Button primitive (used everywhere)
5. **section-heading.tsx** — Heading primitive (used by every section)
6. **section-wrapper.tsx** — Minor updates
7. **ambient-background.tsx** — New atmospheric component
8. **cursor-spotlight.tsx** — New premium detail
9. **layout.tsx** — Root layout updates
10. **navbar.tsx** — Navigation overhaul
11. **hero.tsx** — Hero redesign
12. **social-proof.tsx** — Metrics bar
13. **about.tsx** — About section
14. **services.tsx** — Services section
15. **featured-work.tsx** — Portfolio section
16. **why-choose.tsx** — Differentiators
17. **process.tsx** — Process timeline
18. **industries.tsx** — Industries pills
19. **testimonials.tsx** — Testimonials
20. **faq.tsx** — FAQ accordion
21. **contact-cta.tsx** — Contact/form section
22. **footer.tsx** — Footer
23. **Delete gradient-text.tsx** — Remove obsolete component
24. **Final polish pass** — Spacing, motion, details

---

## What Is NOT Changing

- ✅ Architecture (Next.js App Router, component structure)
- ✅ Content/copy (all text, FAQ answers, service descriptions)
- ✅ Section order and navigation structure
- ✅ Responsiveness strategy (mobile-first)
- ✅ Accessibility (WCAG AA, keyboard nav, ARIA, reduced motion, focus states)
- ✅ SEO (metadata, OpenGraph, JSON-LD, semantic HTML)
- ✅ Form validation (React Hook Form + Zod)
- ✅ Performance targets (95+/100/100/100)
- ✅ Font choices (Space Grotesk, Inter, IBM Plex Sans)

---

## Verification Plan

### Build Check
```bash
npm run build
```
Ensure zero TypeScript errors and successful production build.

### Manual Verification
- Visual inspection of every section against DESIGN.md color palette
- Confirm 90%+ monochrome with accent orange used sparingly
- Verify all animations are subtle and guide attention
- Check responsive behavior at mobile, tablet, laptop, desktop, ultra-wide
- Test keyboard navigation and focus states
- Confirm reduced motion preferences respected
- Verify film grain/noise texture at 2-6% opacity
- Confirm no rainbow gradients remain anywhere

> [!IMPORTANT]
> This is a comprehensive visual overhaul affecting **every component file** in the project. The architecture, content, accessibility, and SEO remain untouched. Only the visual language, color system, interaction quality, and premium details change.

> [!WARNING]
> The `GradientText` component will be deleted and all its usages replaced. The `gradient-text` and `gradient-brand` CSS classes will be removed. Any component currently using these will be updated.
