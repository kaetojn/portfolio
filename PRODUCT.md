# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4, GSAP and Motion for animation, deployed on Vercel. Public repo `kaetojn/portfolio`. (User's choice.)

## Users

Recruiters, hiring managers and other developers who arrive from a link (CV, LinkedIn, a DM) and spend under a minute deciding whether Kaeto Ndu is worth a conversation. Mostly desktop; often a phone first.

## Product Purpose

A one-page portfolio that shows the newest products Kaeto has designed and built. Each project shows a short demo of the app working, a blurb, the stack, a link to the live product and, when the repo is public, to the code. Success: a visitor opens at least one project, watches it work, and reaches a contact link.

## Positioning

A product-focused builder with a designer's taste: real-world ideas, shipped and running, presented with Apple-level structure and polish and one or two moments of play.

## Capabilities and Constraints

- Only recent work is shown. No archive of older repos, forks or coursework.
- Projects live in one data file (`src/data/projects.ts`). Adding a project is one entry plus its demo media.
- Private repos (taxy, round-table) show "Code private" instead of a GitHub link.
- Apps behind a sign-in (Couple Budget passcode, All For One accounts) still link to their live sign-in page (user's choice).
- Each project has its own URL (`/work/<slug>`) so a single project can be shared.
- Contact details (email, LinkedIn URL) are never committed to the repo. They come from environment variables at runtime; the email is only revealed on request, not in page HTML.

## Brand Commitments

- Name: Kaeto Ndu. Pitch: "Building the apps I wish existed."
- Dark, near-black base with one electric blue accent (user-pinned).
- Signature moments (user-pinned): a live grey/white shader in each letter of the name, frozen at rest, playing and stretching elastically on hover (tap on phones); project tiles only, resting on a still frame until hovered; a calm blue pixel-block wipe only when opening a project from its tile; Email opens a compose window without showing the address.
- Tone: sharp, product-focused, structured and premium like Apple, with editorial gallery calm and a playful edge.

## Evidence on Hand

- Five live projects: Taxy, The Round Table, Plan A, All For One, Couple Budget (facts in `src/data/projects.ts`).
- Demo loops are screen recordings of the real apps driven with synthetic data. No real personal data appears in any recording.
- No testimonials, employers, metrics or user counts are on hand; none may be invented.

## Product Principles

1. The work leads; the interface recedes.
2. Prove it runs: real footage of real apps beats description.
3. Fast first: motion never blocks content or input.
4. Play is rationed to the signature moments.

## Accessibility & Inclusion

WCAG AA contrast. Full keyboard path (project open/close, Esc). `prefers-reduced-motion` swaps every effect for fades or stills; video never autoplays for reduced-motion visitors.
