---
name: Signature Spares Trading
description: Spare parts for forklifts, construction machinery, cranes and trucks in Oman; every route ends in a part number.
colors:
  white: "#ffffff"
  surface: "#f3f5f9"
  deep-navy: "#0b1530"
  card-navy: "#121e3e"
  cream: "#f2f5e3"
  muted: "#4b5873"
  lime: "#d3d769"
  navy: "#2f4f91"
  sky: "#52a4ca"
typography:
  display:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "80px"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  index:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  pill: "999px"
spacing:
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s8: "64px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.sm}"
    height: "44px"
  button-primary-on-lime:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.lime}"
    rounded: "{rounded.sm}"
    height: "44px"
  range-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.lg}"
    padding: "8px"
  part-chip:
    backgroundColor: "#dfebf2"
    textColor: "#1b5674"
    rounded: "{rounded.pill}"
    height: "30px"
  step-number:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    size: "36px"
---

## Overview

**North star: "The parts counter, in daylight."** A white industrial site (the client asked for a white page after the dark version). Big Plex type and machines in full-bleed photographs carry it. Lime is the one signal colour, and the part number is the thread through every section.

The client chose this direction in the redesign. The page is built on the taste-skill kit as a tech/hardware page: `site-kind tech`, a white page, a dark footer and the marquee moment.

Mood: engineered, confident, calm. There is no hazard tape, no steel texture and no glow.

## Colors

- **White** `#ffffff`: the page ground, the header once the page scrolls, the hero's quick form and the diagram panel.
- **Surface** `#f3f5f9`: bento tiles, the quote form and photo placeholders.
- **Deep navy** `#0b1530`: all text on white, and the footer's ground (`.ground-inverse`).
- **Card navy** `#121e3e`: the footer's surface only.
- **Cream** `#f2f5e3`: text on the footer and on the hero photograph. Never a page ground.
- **Lime** `#d3d769`: the one action colour: buttons, the hero progress line, the focus ring on dark grounds. Never text on white.
  - It is also the ground of the single brand band (#process), where text turns deep navy.
- **Navy** `#2f4f91`: the step markers on the lime band.
- **Sky** `#52a4ca`: the part chips (12% fill with a 55% border) and the dots between makes in the marquee.
- **Muted** `#4b5873` (`#a3b0c7` on the footer): labels and the grey half of a heading only.
- **Grade names** are navy `#2f4f91`; the focus ring is navy on light grounds.

## Typography

- IBM Plex Sans at 500 for headings and 400 for body.
- IBM Plex Mono only for the slide numbers (01, 02, 03) and the step numbers, both real sequences.
- Sentence case throughout; no all-caps labels.
- Every heading names a thing.

## Layout

- One section per screen at 1440×900:
  - hero;
  - ranges (four cards);
  - brands (marquee and grades);
  - process (lime band);
  - industries (four tall photographs);
  - quote;
  - closing.
- Phones give ranges, brands, process and quote two screens each.
- The `.wrap` is 1280 wide on a 12-column grid. The marquee bleeds to both viewport edges, and its section clips the overflow.

## Elevation & Depth

Flat, with tonal layering: white page, then the light surface, then a 1px navy line at 6–8%. Photographs give the depth. The hero carries a light navy shade only where words sit on it (the left edge, the strip under the header, the strip under the range tabs); the rest of the photograph stays clear.

## Shapes

- Buttons 8px.
- Bento tiles and frames 20px; inset photos 14px.
- Pills fully round.
- The mark is a lime hex nut (a stand-in until the client's logo), beside a stacked wordmark: "Signature Spares" over a mono "Trading · Oman".

## Components

- **Header:** a full-width fixed band, 72px (56px on phones).
  - It is clear over the hero with white words (lime mark), so the photograph runs to the top edge, and turns into an opaque white band with navy words once the page scrolls (always navy words on tablets and phones). It is never a floating pill with page text beside it.
  - No background over the hero; the logo starts on the page's left line and "Request a quote" ends on the right one, the links in the middle with no fill of their own.
  - A lime glide (16% fill, 38% inner line) slides to the hovered link and otherwise rests on the section on screen.
  - "Parts" opens a floating card of the four ranges, each with its photograph.
  - Under 1024px it shows the logo and a round menu button; the sheet lists the words without pictures.
- **Hero slider:**
  - three full-bleed photos crossfade every 6 s;
  - autoplay pauses on hover, on focus, off screen, under reduced motion, and with the pause button;
  - numbered range tabs carry a lime progress line;
  - a quick part-number form card sits under the lead.
- **Range cards:** four upright catalogue cards in a row (two-up from 640px to 1023px, stacked on phones). Each has the part close-up in an inset frame with a navy corner tag (lime mono 01-04), the title, the use line in muted, the typical parts under a dashed rule marked with small navy hex nuts with a lime bore (the mark's shape), and a footer link "Send a part number" to the quote form that covers the card. Hover: the card lifts 6px with a soft navy shadow, the photo zooms, the corner tag turns lime, the nuts turn a sixth one after another, and a lime ground rises behind the footer with a navy arrow disc. No motion under reduced motion.
- **Makes marquee:** the kit's marquee-row moment. It pauses on hover, has a pause button, and becomes a wrapped row under reduced motion and on phones.
- **Process band:** numbered steps beside the four-ranges-to-one-quote diagram, with live pulses on this tech page.
- **Industries:** four 4:5 photographs, each with its title and one line.
- **Quote form:** the kit's recipe. It opens an email to the client's address until a form service exists.

## Do's and Don'ts

- **Do** keep lime as the only filled action colour, with "Request a quote" worded the same everywhere.
- **Do** replace every stand-in photo with the client's own stock, warehouse and team photographs.
- **Don't** put brand logos on the page; makes stay as type.
- **Don't** add scroll fade-ins, glows, gradient text or a second accent.
- **Don't** invent years, counts, clients or certifications.
