# The earlier design

> This describes the design before December 28, 2026. It explains the drawings and report parts that are still in this repository. For the website, read [README.md](README.md).

30West is a Fort Worth consulting office for business owners. Its homepage opens with a machined compass and the line “Grow beyond the next sale”. The reader then meets the work, the team behind it and a way to get in touch. The compass and its needle wordmark carry the identity. Below the hero the layout uses type, space and a change of ground to guide the eye.

The [website repository](https://github.com/rg-tx/30west-website) owns the public pages and their Cloudflare Worker. Use [the homepage decisions and reference images](components/HomePage/README.md) to review a build. Component studies and earlier releases may show previous decisions. [Live homepage](https://30west-review.rmgtx.workers.dev/) · [Editorial Index](components/SiteChrome/README.md) · [CTA rules](components/Controls/README.md) · [Component reference](api/README.md)

## The office page

| Component | Reader’s question | Composition |
| --- | --- | --- |
| [SiteChrome](components/SiteChrome/README.md) | Where can I go from here? | Editorial Index navigation and a Lume Field footer with an oversized wordmark and a Photo credits interstitial |
| [Compass](components/Compass/README.md) | What can this office help me think through? | Matte slate, one live instrument, a filled Contact us action and an underlined Free website review link |
| [Offer](components/Offer/README.md) | What do you help owners decide? | Two named services on a light inset over a full-bleed Sundance Square photograph, each with a red line icon |
| [Method](components/Method/README.md) | What would we do together? | Full Lume with the service-counter image printed in green and ink and three numbered steps |
| [Survey chart](components/SurveyChart/README.md) | How common is this challenge among firms like mine? | Signal, a Braun-inspired display with one emphasized value, three horizontal tracks and a common scale |
| [Office](components/Office/README.md) | Who would I work with? | The team’s work and the supplied color portrait, name and role of Travis Fairbairn |
| [ConversationBand](components/ConversationBand/README.md) | How do I reach you? | City Frame, with a Fort Worth skyline, a warm-paper form, and one Send message action |

See [HomePage](components/HomePage/README.md) for the assembled composition. The hero opens with “Grow beyond the next sale.” Its primary action, “Contact us,” leads to the consulting form. “Free website review” leads to the separate website review page. Keep “How we work” in navigation.

## Composition

At 1020px and wider, pair `grid-editorial` with `gap-columns`. The service inset, numbered steps, chart, biography, contact fields and footer links all start at the same horizontal position. Follow the [desktop and phone references](components/HomePage/README.md#visual-checks) for narrower layouts. The two lines of the stacked Gemini title have the same weight and fill, with no shadow or outline.

The [website review](https://30west-review.rmgtx.workers.dev/review/) uses the same form controls and Lume steps. Its sample report uses paper with ink text in both themes, neutral status labels and a Lume goal. Check the printable report separately. Keep the reading column on the report and photo credits at `container-report`.

Use Swiss editorial composition with Braun-inspired instrument displays and industrial detail. Align headings, body copy and rules to a common grid. Use the condensed display face for section titles, sentence-case IBM Plex Sans for explanations and IBM Plex Mono for measured annotations.

The compass sits on matte slate. The header shares its dark ground. Let the Sundance Square photograph span the service section and keep its light inset legible over the image. Full Lume places the process heading and work image on the left and three numbered steps with ink rules on the right. On phones, the heading, photograph and steps follow in one column.

Use Braun-inspired gauges where they explain a measurement. Keep percentages on a common 0–100% scale, label the values and retain the survey population and source. See [homepage composition](components/HomePage/README.md) for the approved sequence and the studies kept for reference.

For public copy, explain the actual work and the real action each control performs. Use sourced, attributable examples only when the office has a specific case worth telling. Keep invented cases, product-stage labels and workshop material out of the public page. Any quote carries the speaker’s actual words and attribution. Include only verified roles, availability, credentials and outcomes.

## Research behind the changes

Spacing carries most of the grouping on this page. A continuous lume field groups the three process steps. This follows Nielsen Norman Group’s finding that unnecessary enclosures can add clutter even when their contents are already grouped by proximity. [Common Region](https://www.nngroup.com/articles/common-region/)

The contact component uses direct, visible labels above each field, following the GOV.UK Design System’s form guidance. [Text input](https://design-system.service.gov.uk/components/text-input/)

## The instrument and the report

Follow [Gemini Hero Macro](https://github.com/rmgtx/30west-compass-lab/blob/64f8d3e/docs/gemini-hero.md) for the installed camera, material, motion and stills. The [studio guide](1-3d-system.md) covers the earlier standalone instrument. Use one live scene with a still fallback. Scales, plotted routes, tracks and registers remain available for technical reports or workshops when the marks convey information. Their [drawing guidance](2-drawing-layer.md) describes those uses.

## Name and logo

- **30West** is the name and wordmark: one word, with the numeral. **Thirty West**, spelled out, is for formal copy and anywhere the name is read aloud. In running copy it is "the office" after first mention.
- The logo is 30\WEST with the slash drawn as a compass needle: red-orange north half, ink south half, tilted 30° west, a little taller than the letters, with a pivot hole at its centre, as on the 3D compass. Use the outlines in Logos; never retype it or redraw the needle.
- Use the approved light or reversed artwork for the surface. Editorial Index and Lume Field use the full mark. Small-size artwork for reports and signatures keeps the needle the height of the letters and drops the pivot. The homepage share card uses the existing wordmark on lume. [Logo sizes and share card](assets/Logos/README.md)
- The needle glyph (`.w30-needle`) is the logo's slash on its own. It is the system's only pointer: it marks the goal of a Course, the current stage of a Track and an error.

## Writing

Write to an owner in ordinary language. Use “we” for the office and “you” for the owner. Keep each offer description close to the decision someone might bring in, such as deciding who should lead the work or what the business can afford. The office page gives the reader enough information to decide whether to make contact.

Use direct contact language. “Contact us” leads to a short consulting inquiry. Show receipt after the receiving service accepts the message. The separate website review has its own intake.

Keep financial illustrations, investment terms, pricing and unverified outcomes out of office-page copy.

## Color

Raw palette tokens hold values. Semantic tokens assign theme roles such as surfaces, text and focus. Component tokens assign those roles to controls and drawings. The named Full Lume field uses the existing `lume-200` value, #BDE5B3.

- Use warm paper for large reading surfaces, ink for type, and red-orange for small meaningful marks. Use lume for Full Lume and Lume Field, and as a highlight on dark instrument faces such as Signal. Keep the words in the surface’s text color.
- A dial band inside a light page sets `data-theme="dark"` on its section, so every token inside resolves to its dark value. Do not hand-pick inverse colors.
- Use red-orange for needles, service line icons, underlines and error marks. Keep the words beside them in the theme’s text color.

## Type

- **Display:** DIN Condensed Bold, uppercase, tracked `tracking-display`, leading .92 to 1. Four styles: `display-xl` (78px, the page headline), `display-md` (54px, section headings), `display-sm` (32px) and `display-xs` (26px). The first two are fluid: `fluid-display-xl` and `fluid-display-md` scale them with the viewport and hold them at 44px and 38px on a phone. It is the lettering engraved on the dial. DIN Condensed ships only on Apple devices; everywhere else the stack falls to Barlow Condensed 700, which is self-hosted in `fonts/`.
- **Eyebrow and caption:** display 700, uppercase, tracked `tracking-eyebrow`, `text-muted`. `eyebrow` (13px) provides the brief hero descriptor and labels a Readout cell or Track stage; `caption` (11px) labels a drawing and a title block.
- **Editorial type** uses sentence case. The 34px section title gives the process heading and office voice their weight. The 24px entry title is for offer terms and short process headings. Both use IBM Plex Sans semibold.
- **Body:** IBM Plex Sans, 400 and 600, self-hosted. `body` 17/1.55, `lede` 19px muted, `label` 600 at 16px and `label-sm` at 15px, `field` 16px for typed text, `small` 15px.
- **Mono:** IBM Plex Mono, for annotation: indexes, notes under a Readout, references, effort, coordinates. `mono-sm` (13px) in the page, `mono-xs` (12px) on a drawing, `mono-number` (11px bold) in a number square.
- **Floor:** nothing is set smaller than 11px. 11px is for short uppercase captions and plot numbers; a sentence is never smaller than 12px.
- **In CSS:** a component sets `font: var(--text-<style>)`, then `letter-spacing: var(--tracking-display)` or `var(--tracking-eyebrow)` and `text-transform: uppercase` for display, eyebrow and caption. The two fluid styles add `font-size: var(--fluid-display-xl)` or `var(--fluid-display-md)` straight after the shorthand. No component sets a font size, weight or line height of its own, with two marked exceptions in `bundle.css`: the 19px sheet title in a title block and the 13px category under a ledger title.

## Layout

- Page column `container` (1180px) with `gutter` each side, `gutter-phone` at `bp-phone` and below. The inset over Sundance Square keeps both services readable. The image and steps in Method and the portrait and team description in Office stack on narrow screens. The survey switches orientation based on its own width. A page needs `<meta name="viewport" content="width=device-width, initial-scale=1">` or none of the widths below apply on a phone.
- The hero centers its dial above the copy through 720px. Narrow editorial sections follow document order in one column. Editorial Index switches to its icon and in-flow menu at 740px and below. City Frame stacks the heading above its form at 760px and switches the fields to one column at 480px.
- A Plate folds by its own width, not the window's: at `bp-plate` (440px of sheet) and below the gauge drops under its ledger line and the title block gives its first cell a row of its own.
- A drawing scales with its column. It never scrolls sideways and is never cropped. On a phone its captions and key fall near 6px, so the ledger and the copy beside it must say everything the drawing says.
- Text stays within the page column. The Sundance photograph fills its section. The desktop Gemini composition crops the outer bezel at the right edge.
- A section opens with a heading. Whitespace groups paragraphs and separates ideas. Reports can use hairlines for dense comparisons and labelled scales for measurements.
- Section padding is `band-pad` (`clamp(56px, 7vw, 96px)`). The gap between two columns is `gap-columns`. Buttons and single-line fields are `control-height` (48px); anything else tappable has a hit area of at least `tap-target`. Padding, margin and gap come from the `space-*` scale; a size that draws a glyph (the needle, a gauge bar, the arrow, the logo) is set where the glyph is drawn.

## States

Give each decision group at most one filled primary action. Use the secondary outline for a distinct, worthwhile alternative and the tertiary text treatment for a contextual next step. [CTA guardrails](components/Controls/README.md#choose-an-action)

- Text CTAs use the spring cascade on hover and visible keyboard focus. Letters roll up in order and an optional arrow follows. Links, buttons and navigation share the movement while keeping their own roles and emphasis. Reduced motion turns off the cascade. [CTA rules and examples](components/Controls/README.md)
- Fields change border color on hover. Focus is a solid 2px `focus-ring` outline, offset 3px (2px on fields).
- City Frame announces sending in a status line and temporarily disables its submit control. On success, focus the receipt. On failure, keep the typed values and focus the error so the visitor can retry.
- An error turns the field border `accent` and puts a message under it that starts with a red-orange diamond. Form feedback states what happened and what the visitor can do next.

## Motion

The Gemini scene keeps a slow orbit, fluid needle and moving light while visible. The still covers reduced motion, data saving and unavailable WebGL. Controls use the CSS `motion-*` and `ease-*` tokens independently.

Four things move in 2D.

| What moves | When | How | Tokens |
| --- | --- | --- | --- |
| The letters of a button or link label | Hover or visible keyboard focus | Each letter rolls up one line in 600ms and settles after a small overshoot. Each starts 26ms after the one before. | `motion-roll`, `motion-stagger`, `ease-spring` |
| An optional arrow beside the label | Hover or visible keyboard focus | It leaves to the right while its copy arrives from the left, in 500ms, starting with the first letter. | `motion-swap`, `ease-settle` |
| A button | Press | It sets down 1px and draws in by 1.5%, in 180ms, and comes back on release. | `motion-press`, `ease-settle` |
| The needle on a sending button | While a request is open | It swings 34° to each side of north, 1600ms there and back. | `motion-hunt`, `motion-hunt-swing` |

- A label takes 600ms plus 26ms for each letter after the first. “Ask a question” has 12 letters and finishes in 886ms. Leaving the control runs it back, first letter first.
- In the control library only the hunting needle repeats. It stops when the request settles.
- Opaque homepage sections overlap and separate as the visitor scrolls on desktop and touchscreens. Use a fine grain, highlight and shadow at the leading edge, through the final Lume Field footer. Keep scrolling native. Let tall sections finish reading before they pin and restore normal flow for keyboard focus, fragment targets, reduced motion or missing measurements. [Stack specification](components/HomePage/README.md#scrolling-and-edges)
- Under reduced motion the letters and the arrow stay where they are on hover, the press happens with no transition, the sending needle holds still beside its label, and the compass stays a still.
- Every duration and curve in `components/bundle.css` is a `motion-*` or `ease-*` token. A new movement needs a token first, and a reason the reader would recognise.

## Iconography

- Use the compass needle for the identity. Use the bundled Lucide line icons for services and directional links.
- Give icon-only controls an accessible name. When a visible label or process sentence already carries the meaning, hide its icon from assistive technology.
- Service icons use the red-orange accent. Directional icons inherit their link color.

## Imagery

Choose a treatment by subject. Keep the city in monochrome, the process image in ink on lume and the supplied portrait in natural color. Use the [photography standard and generation brief](assets/Photography/STYLE.md) for subjects, lighting, cropping and browser review. The [photography credits](assets/Photography/CREDITS.md) records the sources of the photographs. See the [current compass](components/Compass/README.md) before using historical 3D examples.

## Changing the system

`tokens.json` is the source of truth and `tokens.css` is generated from it: edit `tokens.json`, run `python3 tools/build_tokens.py tokens.json tokens.css`, and commit both. Never edit `tokens.css` by hand. `python3 tools/build_tokens.py tokens.json tokens.css --check` confirms the two are in step.
