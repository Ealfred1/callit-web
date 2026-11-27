# Callit web: design system (source of truth)

Rule: nothing outside these tokens. Change the token here first, then the CSS.

## Colour (all text pairs pass WCAG AA 4.5:1 on their surface)
| token | hex | use |
| --- | --- | --- |
| --ink | #111426 | text, dark surfaces, primary button |
| --paper | #FBF8F1 | page background |
| --white | #FFFFFF | cards |
| --yellow | #FFD23F | the one accent: glow, highlights, active states |
| --teal | #0B7F76 | YES side, positive |
| --red | #D63645 | NO side, large graphics only (4.4:1 on paper) |
| --slate | #5B6478 | secondary text (5.6:1 on paper) |
| --mist | #E7E4DA | borders, dividers |

Gradients: two colours max, soft. One radial yellow glow rising from the bottom of paper or ink. No gradient text.

## Type
- Headings: Instrument Serif, 400 only.
- Body and UI: Onest, 400 and 500 only. Never 600+.
- Scale: 14 / 16 / 18 / 22 / 32 / 56 / 96. Let size do the work.
- Headings two lines at most. Subtitle three lines at most.

## Shape and spacing
- Radius: 20 cards, 999 buttons and chips, 14 inputs.
- Spacing: 8px base (8, 16, 24, 32, 48, 64, 96, 128).
- Borders 1px --mist on paper, 1px --ink on emphasis. No drop shadows. No hover shadows.

## Icons
Hugeicons, rounded stroke, 1.5 stroke width. One library, one style. Icons sit in rounded layouts because buttons are fully rounded.

## Buttons
Pill. Icon inside moves 3px on hover (200ms). Press scales to .98. Primary = ink fill, secondary = white with mist border.

## Motion
150 to 300ms, ease-out. Animate what people touch: buttons, tabs, FAQ rows, slider. Hero product rises once on load. Marquee is slow. Respect prefers-reduced-motion.

## Sections (order)
Header (floating pill) / Hero (centred, product peeks in) / Built on (marquee) / Stats that explain / Problem / Solution (bento) / Signature: living encyclopedia / Fund it (replaces pricing) / FAQ / CTA / Footer.
