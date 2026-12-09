# Design System

**Direction:** premium creative studio meets developer portfolio. Predominantly light, with selected dark sections.

## Colour tokens
| Token | Hex | Use |
|---|---|---|
| Porcelain | #F7F7FB | page background (light) |
| Deep Ink | #171725 | text, dark sections |
| Electric Violet | #7955F5 | primary accent |
| Digital Blue | #478CFF | secondary accent |
| Neon Mint | #43D9CB | sparing highlight |
| Coral | #FF9A67 | sparing highlight |
| Lavender | #D9C8FF | soft fills |
| Soft Grey | #E9E7F2 | borders, dividers |

Components use semantic tokens (`bg`, `surface`, `fg`, `muted`, `line`, `accent`) so the light/dark theme swaps through CSS variables in `src/styles/index.css`.

## Type
- Display: Outfit. Body: Inter. Editorial accent: Instrument Serif (italic, `.serif-italic`), used sparingly.
- All fonts are self-hosted through @fontsource packages (imported in `src/main.jsx`), so no external requests.

## Section tones
`Section tone="default|tint|ink"` switches the palette locally. `ink` is a dark section even in light theme; `tint` is a lavender wash.

## Principles
- One memorable moment per section; everything else stays quiet.
- Asymmetrical editorial layouts with generous whitespace; avoid identical card grids.
- Motion answers user action or marks a single key moment; always respects `prefers-reduced-motion`.

## Hero and About (Phase 2)
- **Hero:** the name is the dominant element: `clamp(3.25rem, 18.5vw, 16rem)` Outfit 800, each letter rising from its own mask (padded horizontally so rounded glyphs are not clipped by the tight tracking). Role line in Instrument Serif italic. Width is reserved for the longest role so nothing shifts as roles change.
- **Composition:** abstract flat shapes (arch, disc with `</>`, dotted orbit, coral half-disc) in brand colours with no gradients or glows. It is an illustration and is `aria-hidden`; no photograph is implied. From 768px it sits beside the text; below that it sits between the name and the text.
- **About:** lavender-tint section, avatar left (5 of 12 columns), copy right. The fallback character is a vector figure that breathes, blinks and follows the pointer slightly; it is replaced by the Spline scene only once that scene has loaded.
- **Rules:** one kinetic moment (the name), one rotating element (roles, pausable, static under reduced motion), everything else quiet. Idle illustration animation is CSS keyframes and is switched off by the global reduced-motion rule.

## Skills and Projects (Phase 3)
- **Skills:** a contents-style category index (numbered, sliding accent bar) beside a staggered logo stage. No cards, no meters, no proficiency. On phones the index becomes a scrolling chip rail (keyboard: arrows, Home, End; selected chip is centred). Logos use real brand colours with lighter variants on dark backgrounds (`brand-scope` CSS variables set from `src/utils/techIcons.js`); skills without a library logo get a monogram tile or a custom `iconUrl`.
- **Projects:** an ink-toned section so the work reads as a gallery. Cards are placed asymmetrically on desktop (7/5, 5/7, centred 8 of 12 columns), with abstract flat cover art per project (`detect`, `wallet`, `classify`, `schedule`, `ledger`). The art is deliberately not a screenshot; set `image` in `projects.js` to replace it with a real one.
- **Detail view:** an accessible modal (bottom sheet on phones, centred panel from 768px): focus trap, Escape/backdrop/close button, inert background, scroll lock, focus returns to the card, previous/next within the active filter. Sections render by `type`: `steps`, `list`, `facts`, `scope` (Implemented vs Proposed).
- **Honesty rules encoded in the UI:** a status label appears only when `status` is set; links appear only for non-empty URLs; sections and notes appear only when the data has them.

## Journey and Creative Corner (Phase 4)
- **Journey** (light section): editorial rows with a sticky left title and content on the right. Education is a vertical timeline: an accent line draws down the rail as you scroll (static and fully drawn under reduced motion), the degree sits in large type with an outlined `BCA` ghost, and the six subjects form a numbered, staggered two-column index with icons. Experience, Certifications and Achievements each use their own layout when filled (timeline, typographic rows, staggered numerals) and a quiet dashed-arch "empty note" when not. Nothing in an empty note imitates an entry.
- **Verification rule:** Experience, Certifications and Achievements render only when `published: true` **and** `verified: true`. `showWhenEmpty: false` hides a block completely. Education follows the brief and needs only `published`.
- **Creative Corner** (ink section, deliberately unlike Projects): a huge title, then three scenes with their own composition: a wide letterbox "title card" frame (AGNIVAN), then split layouts with the art tilted left or right. Art is abstract (title-card, wordmark, spinning record with equaliser bars) and never a still or a finished logo. Interests are one large typographic composition in seven voices (bold, serif italic, outline, light, mint); tools are a credits-style line with real logos (monogram for After Effects).
- **Honest labels:** a status chip appears only when `status` is set (DHI STUDIOS and DHIVIBE are `concept`, as the brief says). AGNIVAN shows no status because completion is not stated. Facts are limited to what the brief provides.
- **Motion:** timeline line (scroll-linked), reveal-on-scroll, subject row hover, equaliser bars, record spin, floating shapes. All of it is switched off by the global reduced-motion rules.
- Helper: `.text-outline` draws outlined text; set its colour with `[--stroke:...]` (default: current text colour).

## Contact and Footer (Phase 5)
- **Contact** (lavender-tint section): left column with the "LET'S CONNECT" eyebrow, a two-voice heading (bold sans, then serif italic in the accent colour), the intro, a "Reach me directly" list of real channels and a quiet arch/orbit detail; right column with the form, offset downward for asymmetry. Channels (email, GitHub, LinkedIn, Instagram) are built from `src/data/contact.js` and `src/data/socialLinks.js` and appear only when configured.
- **Form:** numbered, underlined fields (no boxed card) with a visible label, a 2px focus ring plus an accent bar that draws on focus, an always-reserved error line (no layout jump), and a live character counter on the message. Errors pair an icon with text so they never rely on colour. Inputs are at least 16px (no iOS zoom). States: idle, notice (too fast), error (alert), submitting (spinner, read-only fields, `aria-busy`), success (drawn checkmark, focus moves to the heading).
- **Honest states:** no endpoint shows a dashed "not connected yet" note and a submit produces an error, never a success. Success exists only after a 2xx response.
- **Footer** (ink section, both themes): the identity statement in three typographic voices (bold, serif italic accent, outline), Navigate and Elsewhere lists, a decorative arch/orbit, a giant outlined DHINESH wordmark whose letters rise in once and fill on hover, copyright with a live year, and a back-to-top button.
- **Tokens added:** `--c-danger` (error text: 5.4:1 light, 7+ dark) and `--c-accent-text`.
- **Accent text token (accessibility fix, all sections):** the brand violet `#7955F5` is 4.4:1 on porcelain and 4.1:1 on the lavender wash, too weak for small text. Text coloured with `text-accent` now uses `--c-accent-text` (deeper violet `#623EDC`, 5.6 to 6.5:1 on light surfaces; the existing light violet on dark surfaces). Fills, borders and icons keep the brand violet.
- **Outline text fix (all sections):** the variable display font has overlapping contours, so a plain text stroke also drew lines inside the letters. `.text-outline` and the wordmark now paint the stroke first and fill with the section background, which hides the inner lines and keeps the clean outer edge.
