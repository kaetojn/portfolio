---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/work/[slug]/page.tsx"]
---

# Surface: home (/ and /work/[slug])

Mode: Experience. Visitors: recruiters, hiring managers, developers arriving from a link with under a minute. Job: see that Kaeto ships real, well-designed products; open one; reach contact. Proof: five live apps shown running (synthetic-data recordings). Constraints: fast, keyboard-complete, reduced-motion safe, contact details from env only.

## Direction contract

THESIS: The name is the instrument. Each letter holds its own live, quiet animation that wakes under the cursor, so the first viewport is something to play with, not a header above a portfolio. Refuses the category default of a headline, subcopy, button and a row of equal project cards.

OWN-WORLD: Near-black ground (#07080B) like a dimmed screening room; one electric blue (#3366FF) used as light (focus, hover, the Live button, the pixel wipe), never as decoration; bone-white type. The name's letter animations are a subtle grey-to-white ramp, never blue (user: "Blue is too strong for the name. Make it a subtle white, grey subtle"). Bricolage Grotesque at huge display sizes (variable weight/width carry the elastic play), Instrument Serif italic for single editorial accents, Geist for body, Geist Mono only for stack data. The name is drawn at reduced opacity (user: "reduce opacity on the videos in the letters. more subtle"). Frosted top bar only where content scrolls beneath. Video frames with hairline borders and real shadow depth; tiles rest on a still frame and play only on hover or focus (user: "you dont need the screen to be playing"). Pixel blocks in blue are the transition material.

STORY: Visitor sees the name, hovers a letter and watches it wake and stretch, reads one playful line, scrolls into five equal-size project tiles (still until hovered; user: "Keep tiles previews the same size height etc."), opens one through a short blue pixel wipe, watches its demo at real speed (user agreed "real speed" over the earlier sped-up cuts), clicks Live or Code, or leaves via GitHub, LinkedIn or email (opens a compose window).

FIRST VIEWPORT: Name set across the full width in one line filling the width on wide screens, two lines (KAETO / NDU) on narrow ones (designer call during build, not a user pin), cap height ~38vh total, each letter on a frozen frame of its own grey motion; pitch "Building the apps I wish existed." in body size bottom-left with "wish" in serif italic (no colour); contact links in the frosted bar top-right; a quiet "Selected work" cue bottom-right. No buttons in the hero.

FORM: Pinned by the user, seed: none (pinned): "Dark + one electric accent", "Electric blue", "Live shader per letter", "One palette, eight motions" (then changed to subtle grey/white), "Frozen frame" at rest, "Tap a letter" on phones, "Tiles only" (hover index removed), "Calm block wipe, no sparkle", "Opening from a tile only", "Full-screen overlay, own URL", "structured and premium and fast like apple... one or two moments of play".

SIGNATURE INTERACTION: Opening a project from its tile sweeps blue pixel blocks out from the click point (no sparks, glints or flash), covers the screen and reveals the full-screen project view. Next project and Close cross-fade. Motion grammar: critically damped springs (bounce 0), exponential ease-out, elastic only on the name.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
