# Survey chart

Use this chart to compare shares of respondents who answered the same survey question. In an owner-facing page, the section can open with the decision an owner is weighing. Give the figure its own separate finding that the publisher supports. Follow it with the population, survey year, question-level respondent count, recall period and whether people could choose multiple answers.

## Signal on the consulting homepage

**Local copy candidate.** Lead with “What can your business afford next?” The survey describes pressures reported by employers. Keep that evidence separate from claims about the results of consulting.

Set the owner’s question in the editorial column and the evidence on a separate ink instrument face. Give the finding’s leading value one oversized lume readout. The current survey uses **73%** for rising costs, with **54%** for paying operating expenses and **50%** for uneven cash flow. Align all percentages on a single right edge. Use `fill-comparison` for the two secondary tracks, `track-instrument` behind every fill and `text-instrument` for the scale. Keep the full category names and exact printed values next to their horizontal tracks. Each track uses the same 0–100% scale at every width. The person should be able to compare lengths without relying on color.

At 760px and below, put the editorial copy and the instrument in one column. Preserve the three data rows and show the publisher’s link and source caption directly below the face. “Ask about a growth decision” belongs to the editorial copy as a tertiary action. The source citation stays in the figure.

[Live Signal](https://30west-review.rmgtx.workers.dev/#pressure) · [CTA rules](../Controls/README.md)

## Generic survey component

The standalone chart has an orientation switch when used in articles and reports. Use the following instructions for that component.

### How to read the marks

Each bar measures one share on a common 0–100% scale. Draw one tick at each labeled quarter of the scale, including 0% and 100%. A 2px ink cap sits inside the measured end. Apply `is-highlighted` to the single category named in the finding. It uses compass lume (`#BDE5B3`), and the other categories share a gray darker than the gridlines. In this example the highlighted category ranks first. Position, length and printed values carry the comparison in grayscale. [Drawing conventions](../../2-drawing-layer.md) · [Scale](../Scale/README.md)

| Figure width | Marks and typography |
| --- | --- |
| Above 490 CSS px | Equal-width columns rise from a dark zero baseline. Place the DIN Condensed percentage just above its measured end. Set the complete category in IBM Plex Sans directly below the baseline. Major rules extend from the vertical ruler. |
| 490 CSS px and below | Place a horizontal ruler above the rows. Group each full category at left with its exact percentage at right. A 12px track below each pair spans the full range, with a dark cap at the right end of the fill. Let long categories wrap. |

The breakpoint follows the **figure’s width**. At 180px and below, the 25% and 75% labels move to a second line directly above their ticks. The homepage separately stacks its introduction above the figure at 760px. Set the unit, tick values and source in IBM Plex Mono. Keep the publisher’s link immediately below the plot. The system’s Readout pairs a value with a label. Here the common scale adds the information needed to compare quantities. [Readout](../Readout/README.md)

### Accessible rendering

Name the `figure` from the finding and associate its source caption. A definition list presents each full category followed by its percentage. Mark duplicate graphical ticks and fills `aria-hidden="true"`. In forced colors a `CanvasText` outline preserves the bar’s shape. Leave values visible while the fill grows from zero once on scroll entry (680ms). Reduced motion, printing and JavaScript-off rendering show the final quantities immediately. The chart’s only interactive element is its source link.

### Reuse with another survey

1. Find the exact published question, its answer options and its denominator. Record whether the percentages are weighted. For a multiple-response question, explain that each respondent could select several answers.
2. Update the finding, context, unit and source link together. For every category, replace the `dt` label, the percentage printed in `dd > strong` and the matching `--share`. Keep the source’s precision and check the percentage, label and bar end against the original figure.
3. Test at 1440, 390 and 320 pixels and at 200% browser zoom. Also check the 490/491px figure-width boundary and the consulting homepage’s 760/761px viewport boundary. Each tick should appear once. Check that the 50% bar reaches the halfway rule and all bars end within one CSS pixel of their expected positions. Read every label, check that gridlines clear the numbers, and tab to the source. Check the settled chart with ordinary motion, reduced motion and JavaScript disabled.

In the homepage example, 6,500 U.S. small employer firms answered the question on financial challenges in the past twelve months. The 73%, 54% and 50% are weighted shares for three selected answers. Cite the 2025 survey and the 2026 publication separately. The underlying figure appears on printed page 3, PDF page 9. [Federal Reserve Banks report](https://www.fedsmallbusiness.org/-/media/project/clevelandfedtenant/fsbsite/reports/2026/2026-report-on-employer-firms/2026-report-on-employer-firms.pdf#page=9)

Copy the `figure.w30-comparison` markup and load the shared component CSS and tokens. Give each new figure its own heading, unit and caption IDs and update its ARIA references. The archive script supplies the optional on-entry reveal. [Standalone example](preview.html) · [Earlier homepage example](../../examples/homepage/index.html#pressure) · [Component CSS](../bundle.css) · [Tokens](../../tokens.css)
