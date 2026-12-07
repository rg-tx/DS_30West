30West is the Fort Worth office where owners, families, churches and nonprofits come to get their bearings: to get more from a business they already run, to find the people and structure for what comes next, and to organize around a shared goal. The design system treats that literally. There is one object, a machined compass turned 30° west, and one way of drawing around it.

## The idea: object and drawing

- **The object** is 3D: a precision instrument, photographed in one studio. It is the quality bar for everything else. See the 3D system section.
- **The drawing** is everything in 2D: the survey sheet laid beside the instrument. Hairlines, ticked scales, plotted courses, title blocks, mono annotations. The 30° W arc over the compass was the first piece of it; the drawing layer extends that one idea to the whole page. See the Drawing layer section.

Nothing in 2D imitates 3D. No shadows, no tilt, no cards, no gradients, no fake metal. Where the page needs depth it uses the real object; everywhere else it draws.

## Who it is for and what it says

The main visitor is the owner or operator of a small or midsize business. Families, churches and nonprofits come second. The page is a landing page for the office, not a form: it explains what the office is, gives the owner something true to recognise, and asks for a conversation.

- **The line:** 30West helps owners get more out of what they have already built, so the business stands on more than its next sale.
- **The question we open with:** "What does your business earn on a day nobody walks in?"
- **The three things we align, in this order:** the right people, the right capital, the right model.
- **How we work:** the operator and the constraint come before any talk of money.
- **The ask:** "Talk to the office." The free website review is the smaller first step, offered once, lower on the page.

| Section of a page | Says | Built from |
| --- | --- | --- |
| Hero | The question, and the one action | Compass, primary button |
| The problem | A business on one footing | Footings |
| What we do | People, capital, model | Register |
| How we work | Operator, constraint, then structure | Course with a ledger |
| Who we work with | Owners and operators first | Readout |
| A smaller first step | The website review | Plate |
| Who we are | Two people, one place | People list |
| Start the conversation | Four fields and a button | ConversationBand |

HomePage shows all of it assembled. The current site is a starting point, not a limit: where the two differ, this system wins.

## Rules in one screen

- Ground pages in `surface-page`; alternate with `surface-band`; end with one dial band (`data-theme="dark"` on the section), which is the compass dial at page scale.
- Draw every line from the `drawing` tokens: `stroke-hair` rules, `stroke-mark` marks, ticks at `tick-pitch`.
- Use `accent` for the needle and nothing else: the logo slash, the north half of a needle glyph, the 30° arc, the goal of a Course, a link underline, an invalid field. Never a fill, never a button.
- Use `signal` (lume on black, ink on light) for what is live or done, always with words.
- Show sequence with a Course or a Track, what a business stands on with Footings, documents with a Plate, qualities with a Readout, parallel things with a Register.
- One primary button per view, and it is always "Talk to the office". Every page ends with the ConversationBand.
- One live 3D scene per page at most, always behind a still.
- Say only what is true. No number on a drawing that measures nothing; no figure about money anywhere.

## Name and logo

- **30West** is the name and wordmark: one word, with the numeral. **Thirty West**, spelled out, is for formal copy and anywhere the name is read aloud. In running copy it is "the office" after first mention.
- The logo is 30\WEST with the slash drawn as a compass needle: red-orange north half, ink south half, tilted 30° west, a little taller than the letters, with a pivot hole at its centre, as on the 3D compass. Use the outlines in Logos; never retype it or redraw the needle.
- `30west-wordmark.svg` for light grounds, `30west-wordmark-reversed.svg` for black, at 100px wide and up. Below 100px use `30west-wordmark-small.svg` or `30west-wordmark-small-reversed.svg`: the same mark with a needle the height of the letters and no pivot. Inline, give the letter paths class `k` and the north half class `a` inside `.w30-mk` and it follows the theme.
- The needle glyph (`.w30-needle`) is the logo's slash on its own. It is the system's only pointer: it marks the goal of a Course, the current stage of a Track and an error.

## Content fundamentals

- **Voice:** plain, calm and specific. Short declarative sentences. Honest about limits: confidence levels, "Discovery first", "not a guarantee of outcomes".
- **Person:** "we" for the office, "you" and "your business" for the owner.
- **Direction language** where it is natural: "Which way is your website pulling?", "Tell us where you're headed.", "Five changes, pointed at your goal."
- **Casing:** headings and eyebrows are uppercase by style and written in sentence case. Buttons are sentence case, verb first: "Review my website", "Talk to the office".
- **Start with the owner's problem,** not the network behind the office. The page gives the network one plain sentence; the rest is for a conversation.
- **State aims as aims.** "So the business stands on more than its next sale" is what we work toward. Never write it as a result, and never tell a success story the office cannot document.
- **Explain with a situation, not a mechanism.** The two-technician company with no dispatch system says more than any description of a capital structure.
- **No emoji, no exclamation marks, no superlatives.**
- **Never include** returns, rates, pricing, fund or share details; anything about buying points, matches or member reserves; comparisons with savings accounts or banks; market statistics or awards. Drawings count and name things; they never carry money.
- **Copy is written in this voice** and is ours to shape. Facts about the office (names, roles, what a reply promises, how the network is described) are listed in HomePage for Travis to confirm.

## Color

Three layers: raw palette tokens hold the values and are never used directly; semantic tokens (`surface-*`, `text-*`, `line*`, `accent*`, `signal`, `focus-ring*`) alias them per theme; component tokens (`button-*`, `number-*`, `tick-*`, `graticule`) alias those.

- The palette is light first: warm off-white grounds, ink for text, black only for emphasis, and red-orange only on the needle. Dark is the dial: matte black, bone lettering, lume for what is live.
- A dial band inside a light page sets `data-theme="dark"` on its section, so every token inside resolves to its dark value. Do not hand-pick inverse colors.
- Red-orange as text is `accent-text`; as a mark it is `accent`.

## Type

- **Display:** DIN Condensed Bold, uppercase, `letter-spacing: .005em`, leading .9 to 1. Styles `display-xl` (78px, the page headline) to `display-xs`. It is the lettering engraved on the dial. DIN Condensed ships only on Apple devices; everywhere else the stack falls to Barlow Condensed 700, which is self-hosted in `fonts/`.
- **Eyebrow:** display 700 at 13 to 16px, tracked .14em, `text-muted`.
- **Body:** IBM Plex Sans, 400 and 600, self-hosted. `body` 17/1.55, `lede` 19px muted, `label` 600, `small` 15px.
- **Mono:** IBM Plex Mono, for annotation: indexes, notes under a Readout, references, effort, coordinates.

## Layout

- Page column `container` (1180px) with `gutter`; sections are left-aligned two-column grids that stack below `bp-stack`.
- A section opens with a Scale, a two-digit index and an eyebrow. Inside a section, rows are separated by 1px `line` rules.
- Band padding is `clamp(48px, 7vw, 88px)`. Tap targets are at least `tap-target`.

## States

- Every button and text link has one hover, the spring cascade: the letters of the label roll up one after another, each landing with a small overshoot, and the arrow leaves as the next one arrives. Nothing changes color and nothing else moves. Pressing sets the button down by 1px. Reduced motion turns the cascade off.
- Fields change border color on hover. Focus is a solid 2px `focus-ring` outline, offset 3px (2px on fields).
- Sending shows a small needle hunting beside the label until the request settles; it is still under reduced motion.
- An error turns the field border `accent` and puts a message under it that starts with a red-orange diamond. A sent form is replaced by a Plate holding a Track.

## Iconography

- The system draws rather than decorates: the needle glyph, the arrow on buttons and links, and number squares cover almost every case. Section icons from the current site are not carried over.
- Where an icon is unavoidable, use an inline SVG line icon in `currentColor` at 1.2em. The site's icons match Phosphor's regular weight; the code does not name the set, so confirm before adding more.
- Never color an icon `accent`. Never use emoji.

## Imagery

No photography and no illustration. The only images are 3D instruments and the drawings beside them.
