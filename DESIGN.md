---
name: Khazad-dûm Architectural System
colors:
  surface: '#121316'
  surface-dim: '#121316'
  surface-bright: '#38393c'
  surface-container-lowest: '#0d0e11'
  surface-container-low: '#1b1b1f'
  surface-container: '#1f1f23'
  surface-container-high: '#292a2d'
  surface-container-highest: '#343538'
  on-surface: '#e3e2e6'
  on-surface-variant: '#d4c4b3'
  inverse-surface: '#e3e2e6'
  inverse-on-surface: '#303034'
  outline: '#9d8e7f'
  outline-variant: '#504538'
  surface-tint: '#f8bb6d'
  primary: '#ffc478'
  on-primary: '#462a00'
  primary-container: '#e2a85c'
  on-primary-container: '#623d00'
  inverse-primary: '#82550e'
  secondary: '#9eccef'
  on-secondary: '#00344d'
  secondary-container: '#164b69'
  on-secondary-container: '#8cbbdd'
  tertiary: '#caced9'
  on-tertiary: '#2b3139'
  tertiary-container: '#aeb3bd'
  on-tertiary-container: '#40454e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffddb6'
  primary-fixed-dim: '#f8bb6d'
  on-primary-fixed: '#2a1800'
  on-primary-fixed-variant: '#643f00'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#9eccef'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#164b69'
  tertiary-fixed: '#dee3ed'
  tertiary-fixed-dim: '#c2c7d1'
  on-tertiary-fixed: '#171c23'
  on-tertiary-fixed-variant: '#42474f'
  background: '#121316'
  on-background: '#e3e2e6'
  surface-variant: '#343538'
typography:
  display-lg:
    fontFamily: Marcellus
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
    letterSpacing: 0.1em
  display-md:
    fontFamily: Marcellus
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
    letterSpacing: 0.05em
  headline-lg:
    fontFamily: ebGaramond
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: ebGaramond
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: plusJakartaSans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: plusJakartaSans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: plusJakartaSans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  display-lg-mobile:
    fontFamily: Marcellus
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: ebGaramond
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
This design system captures the subterranean majesty and ancient craftsmanship of Moria. The aesthetic is defined as **Cinematic Mysticism**, blending high-fidelity Glassmorphism with Brutalist structural integrity. It evokes a sense of being deep within the Earth, where light is a precious commodity and every surface carries the weight of history.

The visual narrative focuses on the interplay between "The Stone" (dark, immutable surfaces) and "The Glow" (the ethereal radiance of mithril and gold). It is tailored for a literary and scholarly audience that values atmospheric immersion, scholarly depth, and the preservation of ancient lore.

**Core Principles:**
- **Subterranean Depth:** Use of deep shadows and translucent layers to simulate cavernous space.
- **Luminous Hierarchy:** Light should appear to emanate from the elements themselves, rather than an external source.
- **Architectural Rigor:** Layouts should feel constructed and sturdy, mirroring the dwarven mastery of stone.

## Colors
The palette is rooted in the darkness of the mountain, punctuated by the riches found within its depths.

- **Primary (Runic Gold):** Used for critical calls to action, active states, and highlighting the most important lore. It represents the warmth of the forge and the wealth of Durin.
- **Secondary (Istari Blue):** Reserved for wisdom, guidance, and interactive elements that provide deeper context. It evokes the starlight trapped in *ithildin*.
- **Neutral (Moria Stone):** A deep, near-black foundation. Use `#0A0B0E` for global backgrounds and `#12151C` for raised surfaces to create a sense of geological layering.
- **Accent (Mithril Silver):** A cool neutral (`#B4B9C3`) used for secondary text and borders to provide contrast without competing with the gold.

## Typography
The typographic system reconciles the ancient with the modern.

- **Display (Marcellus):** Used for titles, section headers, and navigation. It must always be in Uppercase to mimic the monumental inscriptions of the East Gate.
- **Headings (EB Garamond/Cormorant Style):** Used for literary quotes, subtitles, and storytelling. Use Bold Italic specifically for quotes from the Red Book of Westmarch to evoke a manuscript feel.
- **Body & Interface (Plus Jakarta Sans):** Ensures high legibility for long-form scholarly articles and administrative UI. Its soft, rounded terminals contrast beautifully against the sharp stone-like display type.

## Layout & Spacing
The layout follows a **Monolithic Grid** philosophy. Content is treated as "carved" out of the page.

- **Grid:** A 12-column system for desktop with generous gutters to allow the dark background to breathe.
- **Rhythm:** Use an 8px base unit. Component padding should be generous (typically 24px or 32px) to maintain a sense of monumental scale.
- **Mobile Adaption:** On mobile, margins reduce to 16px, and complex multi-column grids collapse into a single vertical "shaft" of content.

## Elevation & Depth
Depth is not communicated through shadows, but through **Luminance and Translucency**.

- **Surface Layers:** Use "Runic Crystal" (`#12151C`) with a backdrop-blur of `12px` and a 10-20% opacity. This creates a frosted, crystalline effect as if looking through sheer stone.
- **Glow Effects:** Instead of drop shadows, use `box-shadow: 0 0 15px rgba(226, 168, 92, 0.2)` for active gold elements. This simulates the light-from-the-dark atmosphere.
- **Borders:** Use thin, 1px "Mithril" borders (`#B4B9C3` at 15% opacity) to define edges without breaking the dark immersion.

## Shapes
The shape language is **Structured and Geometric**.

- **Primary Radius:** Use a "Soft" (4px) radius for most UI elements. This mimics stone that has been precisely cut but slightly weathered by time.
- **Interactive Elements:** Buttons and tags may use the "Soft" setting, but never "Pill-shaped," as the latter feels too modern and organic for the dwarven aesthetic.
- **Hard Edges:** Large layout containers or image frames should remain "Sharp" (0px) to emphasize the architectural feel of Moria’s pillars.

## Components
Consistent styling for the Fellowship's interface:

- **Buttons:** Primary buttons use a solid Runic Gold background with Marcellus text. Secondary buttons are "Ghost" style with a Mithril border that glows Gold on hover.
- **Cards (Crystals):** Use the backdrop-blur surface with a subtle top-light gradient (white at 5% opacity) to simulate light hitting the top edge of a stone block.
- **Input Fields:** Dark backgrounds (`#050608`) with 1px borders. The focus state should trigger an Istari Blue glow.
- **Chips/Tags:** Small, sharp-cornered boxes with low-opacity Blue or Gold backgrounds, using `label-sm` typography.
- **Dividers:** Do not use simple lines. Use a 1px line that fades out at both ends, or a centered runic glyph to separate major sections.
- **Special Component (The Runic Scroll):** A long-form text container with a distinct left-side border in Runic Gold, used for highlighting lore or important announcements.