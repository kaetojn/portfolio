---
name: Kaeto Ndu
description: Building the apps I wish existed.
colors:
  ground: "#07080b"
  surface: "#0e1016"
  line: "rgb(255 255 255 / 0.09)"
  ink: "#eceef3"
  muted: "#8d93a3"
  blue: "#3366ff"
  blue-bright: "#6f96ff"
  blue-hover: "#4775ff"
  name-deep: "#3c3e44"
  name-mid: "#74777f"
  name-bright: "#b0b3bb"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 75, \"opsz\" 96"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 75, \"opsz\" 96"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.1vw, 1.9rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontWeight: 400
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  focus: "4px"
  tile: "18px"
  stage: "20px"
  pill: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "48px"
  grid-gap: "24px"
  tile-row: "56px"
  tile-row-lg: "80px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "#4775ff"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  chip-stack:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  project-tile:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.tile}"
  top-bar:
    backgroundColor: "rgb(7 8 11 / 0.62)"
    textColor: "{colors.muted}"
    padding: "14px 48px"
---

# Design System: Kaeto Ndu

## Overview

**Creative North Star: "The Dimmed Screening Room"**

A near-black room where the work is the only lit thing. The name is an instrument: eight heavy condensed letters, each holding its own quiet grey motion, frozen at rest and waking under the cursor. Below it, five equal project tiles rest on still frames and play only when hovered or focused. One electric blue is used strictly as light (focus, hover, the Live button, the pixel wipe), never as fill or decoration.

Density is low and the rhythm is gallery-like: generous gutters, big type, one sentence of copy where others would put a paragraph. Play is rationed to two moments, the name and the blue block wipe that opens a project from its tile. Everything else is critically damped and fast.

**Key Characteristics:**
- Near-black ground, bone-white ink, one electric blue as light.
- The name is grey-to-white only; blue never enters it.
- Bricolage Grotesque at extreme condensed display sizes; Instrument Serif italic for one word at a time.
- Video in hairline-bordered frames with real shadow depth, still until engaged.
- Springs with zero bounce, exponential ease-out; elastic only on the name.

## Colors

A dark, cool-neutral palette with a single saturated blue held back for light and state.

### Primary
- **Electric Blue** (`blue`): the Live site button fill, text selection, and the pixel wipe's key block colour. Never a background area, never text on the page body.
- **Lit Blue** (`blue-bright`): focus rings, hover text on footer links and Next project, and (at 45-50% alpha) hover borders on tiles and ghost buttons.

### Neutral
- **Screening Black** (`ground`): page, project view and theme colour.
- **Frame Black** (`surface`): the fill behind video inside frames.
- **Hairline** (`line`): every border and divider, white at 9%.
- **Bone Ink** (`ink`): headings, body, primary links.
- **Ash** (`muted`): secondary text, project kind, stack data, nav links at rest.

### The Name Ramp
- **Graphite / Pewter / Silver / Bone** (`name-deep`, `name-mid`, `name-bright`, then `ink`): the only colours the letter shaders may use. The darkest step stays mid-dark so every letter reads on the ground even on its darkest frame. The whole name is drawn at 55% opacity so it stays quiet against the ground.

### Named Rules
**The Blue Is Light Rule.** Blue appears only where something is lit by attention: focus, hover, the primary action, the wipe. If a blue element has no state or action behind it, remove it.

**The Grey Name Rule.** The name's motions stay inside the grey-to-white ramp. Blue in the name was tried and rejected by the user as too strong.

## Typography

**Display Font:** Bricolage Grotesque (variable `wdth` 75, `opsz` 96, weight 800)
**Body Font:** Geist
**Accent Font:** Instrument Serif, italic only
**Label/Mono Font:** Geist Mono

**Character:** A loud, condensed grotesque for names and statements against a calm neo-grotesque for everything read; the serif italic is a single editorial breath inside a line.

### Hierarchy
- **Hero name** (800, condensed, sized to fill the content width, cap height capped near 46vh on one line or 30vh per line stacked, tracking +0.025em): drawn into a canvas; the real `h1` is screen-reader only.
- **Display** (800, `clamp(3rem,7vw,6rem)` in the footer and `clamp(3.2rem,8vw,6rem)` for project titles, line-height 0.85): statements and the open project's name.
- **Headline** (800, `clamp(2rem,3.4vw,3rem)`, line-height 1): tile project names; Next project uses `clamp(2.2rem,5vw,4rem)`; the Selected work heading uses `clamp(1.6rem,2.6vw,2.4rem)`.
- **Title** (500, `clamp(1.25rem,2.1vw,1.9rem)`, 1.15, balanced, max 34ch): the pitch line under the name.
- **Body** (400, 1rem/1.55; blurbs 1.125rem relaxed, max 62ch): project blurbs and notes. UI text (nav, buttons, cues) is 0.875rem.
- **Accent** (Instrument Serif italic 400): one word in a line ("wish", "building") and the project kind beside a name, always in `ink` or `muted`, never coloured.
- **Label** (Geist Mono 0.75rem, uppercase 0.06em on tiles): stack data only, plus the ESC key hint.

### Named Rules
**The One Serif Word Rule.** The serif italic marks one word or one short phrase per line. It never sets a whole sentence and never takes colour.

**The Mono Is Data Rule.** Geist Mono is reserved for stack lists and key hints. It is not a heading or eyebrow face.

## Layout

Full-bleed sections with side gutters of 20px, 32px from 640px, 48px from 1024px. The project view caps content at 1400px.

The hero is the name, then a bottom row with the pitch on the left and a quiet "Selected work" cue on the right (cue hidden on phones). The name sits on one line when the content area is wider than 1.15x the viewport height, otherwise as KAETO / NDU.

Work tiles are all the same size: a two-column grid from 768px, every frame 16:10, the fifth tile sitting in the left column. Gaps: 24px columns, 56px rows (80px at lg). Below 768px tiles stack in one column. The project view puts the demo first (16:10, sized to fit the viewport height), then a 7/5 split of name and details.

## Elevation & Depth

Depth comes from two places only: video frames lifted off the ground by a layered soft shadow, and the frosted top bar that content scrolls beneath. Everything else is flat on the ground, separated by hairlines.

### Shadow Vocabulary
- **Frame lift** (`0 1px 0 rgb(255 255 255 / 0.04) inset, 0 24px 60px -24px rgb(0 0 0 / 0.8), 0 8px 20px -12px rgb(0 0 0 / 0.6)`): every video frame.
- **Blue glow** (`0 10px 30px -10px rgb(51 102 255 / 0.7)`): the Live site button only.

### Named Rules
**The Frosted Bar Rule.** Glass (`rgb(7 8 11 / 0.62)`, blur 18px, saturate 160%) is used only on bars that content scrolls beneath, and falls back to solid ground under reduced transparency.

## Shapes

Soft, large radii on media (18px tiles, 20px project stage), full pills on every button and chip, square elsewhere. Borders are always the 1px hairline; a dashed hairline means unavailable ("Code private"). Arrows are inline 1.4px-stroke SVG strokes, never glyphs.

## Components

### Buttons
- **Shape:** full pill.
- **Primary (Live site):** Electric Blue fill, white 0.875rem medium text, 12px 24px padding, blue glow; hover lifts to `blue-hover` (`#4775ff`); press scales to 0.97.
- **Ghost (GitHub, Close):** transparent with hairline border, ink text; hover tints the border Lit Blue at 50%; press scales to 0.97.
- **Unavailable:** dashed hairline, muted text, not interactive.

### Chips
- **Stack chip:** hairline pill, Geist Mono 0.75rem in Ash, 6px 12px. Shown in the project view; tiles show the same stack as a dotted mono line.

### Project Tile (signature)
- A whole-tile button: frame (18px, surface fill, frame lift) holding the demo on its poster frame, then the name in headline type with the kind in serif italic, then the stack line.
- **Hover/focus:** demo plays, border goes Lit Blue at 45%, video scales 1.025 over 700ms, a small arrow slides in after the name. Press scales the frame to 0.985.
- **Open:** triggers the pixel wipe from the click point.

### Navigation
- Fixed frosted bar with hairline bottom border: name at left in ink, GitHub / LinkedIn / Email at right in Ash, hover to ink. Email fetches the address and opens a compose window; the address is never rendered.
- Footer repeats the links at 1.25rem in ink with hairline underlines that turn Lit Blue on hover.

### The Living Name (signature)
- One WebGL pass paints eight letters, each with its own motion (chrome, ink-in-water, plasma, glitch, ripples, aurora, stars, warp) from the name ramp.
- At rest each letter holds a distinct frozen frame. Under a fine pointer the hovered letter plays and nearby letters stretch (up to +20% height, -7% width), springing back with `elastic.out(1, 0.28)` over 1.3s. On touch, a tap plays that letter for 2.6s. Reduced motion: frozen frames only.

### Pixel Wipe (signature)
- Blue blocks (16px cells at 320x180, scaled crisp) snap in along a ragged front from the click point, settle to ground colour, cover the screen at about 0.35s, then flick blue and shrink away by 0.78s. No sparks, glints, glow or white.
- Plays only when opening a project from a tile. Next project and Close cross-fade (in 0.28s expo, out 0.22s). Reduced motion: instant swap.

## Do's and Don'ts

### Do:
- **Do** keep blue to focus, hover, the primary action and the wipe (The Blue Is Light Rule).
- **Do** rest every video on its poster frame and play it only while hovered, focused, or open in the project view; never for reduced-motion visitors.
- **Do** use spring transitions with bounce 0 (0.8-0.9s) and `cubic-bezier(0.16, 1, 0.3, 1)` for state changes.
- **Do** put media in frames: 1px hairline, surface fill, frame lift shadow, 18-20px radius.
- **Do** mark one word per line with Instrument Serif italic, uncoloured.

### Don't:
- **Don't** put blue, or any hue, into the name's shaders.
- **Don't** use elastic or bouncy easing anywhere but the name.
- **Don't** play the pixel wipe for Next, Close or any click other than opening from a tile, and don't add sparks, glints or flashes to it.
- **Don't** show the email address on the page or in the HTML.
- **Don't** add a duplicate list or index of the projects alongside the tiles.
- **Don't** add kickers, eyebrows or years above headings.
