# SiteChrome

## Editorial Index

Editorial Index is the standard global navigation for the consulting homepage. On the consulting homepage use the full reversed wordmark on the dark Gemini ground, one hairline and compact IBM Plex Sans labels. The footer uses the ink version of the same paths. On light supporting pages, use that ink version in the header too. Keep the header in document flow. The wordmark returns to the top on the homepage and to the homepage from a supporting route. Leave a keyboard skip link before the header. [Shipped homepage](https://30west-review.rmgtx.workers.dev/) · [Interactive preview](preview.html)

### Desktop · 741 px and wider

Place the 132 px wordmark at the left, the three section links in the center, and **Contact us →** at the right on the same baseline. Use `text-navigation` for resting section links and `text-primary` for hover, keyboard focus and the active section. Use `gap-navigation` above 820px and 14px between 741px and 820px. Keep the right link a quiet route to the form. Give only the section selected by the current URL fragment an accent rule.

![Editorial Index at 1440 px with the 30West wordmark, centered section links and Contact us on the right](desktop.png)

### Mobile · 740 px and narrower

Show the wordmark and a single two-line **Menu** icon with a 44 × 44 px hit area. The icon becomes an X when expanded. Open a tray in the page flow beneath that row. Keep every label left-aligned in one column with matching padding and at least 52 px of row height. Finish with a full-width **Contact us** row in `ink-900` with white text. The mobile contact row has a text-only label. Keep this ink row on the dark header too.

| Closed | Open |
| --- | --- |
| ![Wordmark and two-line Menu icon at 390 px](mobile-closed.png) | ![Open mobile tray with three section links above the black Contact us row](mobile-open.png) |

### Routes and interaction

| Order | Label | Destination |
| --- | --- | --- |
| 1 | What we do | `#work` |
| 2 | How we work | `#how` |
| 3 | Who we are | `#office` |
| 4 | Contact us | `#talk` |

- Share one set of links across both layouts. Keep the cost survey in the page sequence. On a supporting route with a local task, use the same wordmark, spacing and compact type with the relevant local link, such as **See what you get** on Website Review.
- Keep section links as native anchors. Set `aria-current="location"` from the matching fragment. On an unfragmented URL, all section links use the resting state.
- Use a native button with the accessible name **Menu**, `aria-expanded` and `aria-controls`. When closed, its tray is hidden from sight, keyboard and assistive technology. With JavaScript unavailable, all four links stay reachable and the toggle stays hidden.
- Enter and Space operate the toggle. Escape closes the tray and returns focus to Menu. Clicking outside or moving focus beyond the header closes it. Selecting a link closes the tray and puts focus on the destination. Preserve browser history and repeat fragment navigation.
- Keep each text action’s accessible label stable and apply the shared letter roll on hover and keyboard focus. Follow the reduced-motion preference. The Menu icon switches states instantly. [CTA hierarchy and controls](../Controls/README.md)

In the interactive preview, check 1440, 390 and 320 px. Verify the single-column layout, focus return on Escape, section routing, reduced motion, and the link fallback without JavaScript. [Preview source](preview.html) · [Styles](header.css) · [Behavior](header.js)

## Lume Field footer

Use `lume-200` as the full-width surface with an oversized ink 30West wordmark as the return-to-top link. Keep the utility line compact, with Fort Worth, Texas, **Free website review** as a tertiary link, and **Photo credits** as a quieter underlined utility. Align the links with the form column and distribute them to its edges. At 760px and below, place the links below the location. The footer is the final overlapping panel and uses the same grain edge and motion preferences as the other homepage panels. [Shipped footer](https://30west-review.rmgtx.workers.dev/#footer)

Open attribution in a titled **Photo credits** interstitial with a visible Close action and Escape support. Restore focus to the footer link when it closes. Keep the anchor’s standalone credits destination working without dialog support, with **Back to footer** returning to `#footer`. [Standalone photo credits](https://30west-review.rmgtx.workers.dev/photo-credits/)
