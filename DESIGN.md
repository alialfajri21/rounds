---
name: Rounds
description: Private internal medicine study site led by organ pictures
colors:
  ground: "#dbe6e7"
  band: "#cff3f3"
  shell: "#eef7f8"
  page: "#ffffff"
  studio: "#ffffff"
  ink: "#1a171c"
  ink-2: "#4e5661"
  line: "#c9dbde"
  coral: "#ff7d5b"
  rust: "#b03a1b"
  turquoise: "#4be5e5"
  teal: "#0c7377"
typography:
  display: {fontFamily: "Schibsted Grotesk", fontSize: "clamp(2.2rem, 3.9vw, 3.7rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em"}
  headline: {fontFamily: "Schibsted Grotesk", fontSize: "clamp(2.1rem, 3.6vw, 3.3rem)", fontWeight: 700, lineHeight: 1.12}
  title: {fontFamily: "Schibsted Grotesk", fontSize: "1.55rem", fontWeight: 700, lineHeight: 1.12}
  body: {fontFamily: "Schibsted Grotesk", fontSize: "17px", fontWeight: 400, lineHeight: 1.6}
rounded: {control: "6px", box: "8px", panel: "10px"}
spacing: {gap: "8px", bar: "68px"}
---
# Design System: Rounds

## Overview
**Creative North Star: "The organ on the table"**

You choose an organ and the site turns to it. Every page is two panels. The left one says where you are and holds the controls. The right one holds the work.

The structure is inspired by quynh.moe. The supplied organ illustrations sit on plain white beside flat turquoise and white panels.

**Key Characteristics:**
- Two panels, 2:3, with an 8px gap
- Organ pictures lead; interface colour stays flat
- A dial with one spoke per lesson
- Coral means action or finished work

## Colors
Coral, turquoise, shell white and near-black, sampled from the user's picture. Tokens live at the top of `css/site.css`; change them only there.
### Primary
- **Coral** (#ff7d5b): main buttons, done beads, current markers. Text on it is near-black.
### Secondary
- **Turquoise tint** (#cff3f3): control panels and calculator results. Full turquoise (#4be5e5) marks correct answers in the practice ring.
### Neutral
- **Studio white** (#ffffff): behind organ pictures, white in both themes.
- **White page** (#ffffff) and **shell** (#eef7f8): reading, and boxes inside reading.
### Named Rules
**The Flesh Rule.** Flesh, bone and vessel colours belong to organs, never to the interface.
**The Scope Rule.** Put `.studio` on a panel and every component inside it uses the light colours, also in the dark theme. Do not write one-off styles.

## Typography
**Display and Body Font:** Schibsted Grotesk, self-hosted, with system-ui as fallback. One family; weight and size carry the hierarchy.
### Hierarchy
- **Display** (800, 2.2 to 3.7rem, 1): chapter name on the home page
- **Headline** (700, 2.1 to 3.3rem): page titles
- **Title** (700, 1.55rem): sections
- **Body** (400, 17px, 1.6): lessons, up to 70 characters a line

## Layout
Desktop: the left panel sticks at full window height and scrolls by itself; the page scrolls the right one. Home fits one screen. The top bar takes the colours of the panels beneath it. At 860px and below the panels stack, the menu moves to the bottom, and pictures come first except in lessons, where the text does.

## Elevation & Depth
No shadows, except picture cards that can be dragged: `0 10px 24px -14px rgba(26,23,28,.45)`.

## Shapes
10px panels, 8px boxes, 6px controls. Organ pictures are cut out on white, so no picture shows a frame.

## Components
- **Dial** (`fan()` in `js/app.js`): curved spokes. Home: numbered lesson links, coral when done, ringed when next. Practice: one bead per question, turquoise right, coral wrong.
- **Picker**: three visible rows, organ, tick, chapter. Wheel, arrows, swipe and click move it.
- **Buttons**: 46px high; coral filled for the main action, outlined otherwise.
- **Chips**: 44px high; near-black when selected.

- **Lesson order**: lesson, hard parts, attending asks, check yourself, everything in the book, newer than the book.
- **Book text** (`.book`): jump chips (`.skips`) when there are more than two parts, a closed list of short forms, dotted short forms that open in place, pictures that enlarge.
- **Newer than the book** (`.news`): year, one plain sentence or two, then the linked source.

## Motion
One authored moment: the dial fans open while the organ slides. The same organ picture carries across pages where the browser supports view transitions. All of it stops when the system asks for reduced motion.

## Do's and Don'ts
- **Do** keep the left panel for place and controls, the right one for work.
- **Do** give every new chapter a picture cut out on pure white.
- **Don't** add small labels above headings, section numbers, glass, gradients in text, or stripes down one side of a box.
- **Don't** add a second accent colour.

## Picture sources
- `assets/book/`: figures from the owner's copy of the book. Private use only.
- `assets/organs/` brain, heart, lungs, liver, gut, eye, knee, kidneys, bladder, body: felt-style set supplied by the site's owner (December 2026), cut out on white. `original/` holds them on blue; `original/first-set/` holds the earlier realistic set.
- `adrenals.jpg`: cropped and enlarged from the supplied kidneys picture.
- `blood.jpg`: supplied by the site's owner in the same felt style (December 2026), cut out on white; cells cropped by the picture's edge and blurred ones left out. `original/blood.jpg` is the full picture.
- `assets/plates/`: from the owner's copy of the book. Private use only.
