---
version: alpha
name: Nicolas Hübner Portfolio 2026
description: Dark-first, confident, premium personal site. One violet accent, Inter plus JetBrains Mono, restrained motion.
colors:
  primary: "#8B7CFF"
  on-primary: "#0A0A0B"
  background: "#0A0A0B"
  surface: "#111114"
  surface-raised: "#17171C"
  border: "#26262D"
  text: "#EDEDEF"
  text-muted: "#A1A1AA"
  light-background: "#FAFAFA"
  light-surface: "#FFFFFF"
  light-text: "#0F0F12"
  light-text-muted: "#52525B"
  light-primary: "#5B45E0"
typography:
  display:
    fontFamily: Inter
    fontSize: 4.5rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  h2:
    fontFamily: Inter
    fontSize: 2.5rem
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  h3:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Inter
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: 8px
  md: 14px
  lg: 22px
  full: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    padding: 12px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview

Linear/Vercel/Raycast level polish: near-black canvas, hairline borders, one violet accent used only for action and emphasis. Mono type marks metadata (labels, stack, repo names). Mobile-first: single column, 16px gutters, scales to a 1120px container.

## Colors

- **Background `#0A0A0B` / Surface `#111114`:** canvas and cards. Layers separated by 1px borders (`#26262D`), not shadows.
- **Text `#EDEDEF` on background:** 17:1. **Muted `#A1A1AA`:** 7.7:1 on background, 7.0:1 on surface. Both pass AA and AAA for body.
- **Primary `#8B7CFF`:** 6.4:1 on background (AA text). Buttons use `#0A0A0B` text on it, 6.4:1.
- **Light theme:** background `#FAFAFA`, text `#0F0F12` (18:1), muted `#52525B` (7.6:1), accent `#5B45E0` (6.6:1 on white). Toggle in header; dark by default; the choice is saved in localStorage.

## Typography

Inter (body, headings, tight negative tracking on large sizes) and JetBrains Mono (labels, stack chips, repo names). Fluid sizes with `clamp()`: display 2.5rem to 4.5rem, h2 1.9rem to 2.5rem. Body never below 1rem; mono labels never below 0.8125rem.

## Layout

8px base grid. Container max 1120px, gutters 16px mobile / 32px desktop. Sections separated by 96px (64px mobile). Grids collapse to one column below 760px. Header is sticky with blur; nav collapses to a compact menu on mobile.

## Elevation & Depth

Flat. Depth comes from 1px borders, a faint radial accent glow behind the hero, and a subtle grid mask. Hover on cards raises border contrast and lifts 2px.

## Shapes

Cards 22px, controls 14px, buttons and chips fully pill. Photo uses 22px radius with accent ring.

## Components

`button-primary` is the single high-emphasis action per view (hero "View work", contact "Email me"). `button-secondary` is outline. `card` holds case studies and repos. Chips (mono, pill) list stack.

## Motion

Sections fade and rise 12px over 500ms ease-out once on entering the viewport (IntersectionObserver). Hover transitions 150ms. Under `prefers-reduced-motion: reduce` every animation and transition is disabled and content is visible immediately. Content is visible without JS.

## Do's and Don'ts

- Do keep one accent. Do keep focus rings visible (2px accent outline, 3px offset).
- Do not show client names, patient data, internal URLs or real screenshots of commercial products. Case studies stay generic.
- Do not add decorative motion that loops.
