# Consulting homepage

The homepage helps an owner of an established business decide whether to start a consulting conversation. **Local copy candidate.** The table describes the proposed copy on the existing layout. The screenshots and live link below document the previous release. The in-repo [homepage snapshot](../../examples/homepage/README.md) shows the earlier website handoff. [Live example](https://30west-review.rmgtx.workers.dev/)

| Order | Proposed composition |
| --- | --- |
| Header | [Editorial Index](../SiteChrome/README.md) on the dark ground with the full reversed mark. The mobile menu ends with a left-aligned ink Contact us row in white type, without an arrow |
| Opening | [Gemini compass](../Compass/README.md) on matte slate, “Grow beyond the next sale.”, a filled **Contact us** and an underlined **Free website review** |
| What we do | [Sundance Inset](../Offer/README.md) with a monochrome arch and tower, warm paper and two red service icons |
| How we work | [Full Lume](../Method/README.md) with the service-counter image in ink on lume and three unboxed numbered steps |
| What can your business afford next? | [Signal](../SurveyChart/README.md#signal-on-the-consulting-homepage) with a sourced finding and a contextual growth-decision link |
| Who we are | [Travis Fairbairn and the 30West team](../Office/README.md) with his supplied portrait in natural color |
| Contact us | [City Frame](../ConversationBand/README.md) with a monochrome skyline, warm paper, one submission action and a focused receipt |
| Footer | [Lume Field](../SiteChrome/README.md) with the large approved wordmark, Free website review and Photo credits |

## Alignment and typography

At 1020px and wider the shared 1180px wrapper uses `grid-editorial` with `gap-columns`. At 1440px, the reading edge falls 672px from the left. Check it across the service inset, process, chart, profile, contact fields and footer links. Keep the phone gutter at 16px through 560px. The menu switches at 740px and the compass stacks through 720px of container width.

The introduction reads “We help business owners take routine work off their desks and decide what the business can afford next.” Both lines of the stacked headline inherit the same display face, weight, size and fill. Keep shadow and stroke off both lines there. Preserve the desktop contrast treatment over the stone.

Use the [shared controls](../Controls/README.md) for **Contact us** (`#talk`) and **Free website review** (`/review/`). When they need two rows, move the whole review link below the button at the usual type size. Keep **How we work** in navigation (`#how`) and the review link in the footer. Use the two service entries to connect staff oversight of AI-assisted tasks with decisions about the business’s next investment.

## How to carry the design forward

Keep the shared edges of titles, rules and controls. Use differences in image width, subject and color to give sections their own identity. Keep DIN Condensed with Barlow Condensed fallback, IBM Plex Sans for reading and IBM Plex Mono for measurements. Use red for the needle, service icons and selected links. Lume can cover a page or pick out one important reading. Preserve the [photography choices](../../assets/Photography/STYLE.md) by placement.

The [Museum für Gestaltung Zürich redesign](https://www.liip.ch/en/blog/museum-fur-gestaltung-zurich-a-new-digtial-experience) shows how varied imagery works within a restrained grid. [Eggbühl’s entrance numbers](https://bivgrafik.ch/en/signage/living/eggbuehl-zuerich/) use the building surface itself. Apply that idea to the process numbers on lume. [Braun](https://www.braun-audio.com/en-GB/stories/design/braun-colour-choices/) and [Teenage Engineering](https://teenage.engineering/products/op-xy) use color to identify specific functions. Keep the chart’s common 0–100% scale and single highlighted reading. Leave decorative gauges and progress rails out of the page.

## Visual checks

| Placement | Desktop | Phone |
| --- | --- | --- |
| Editorial Index | [1440px](../SiteChrome/desktop.png) | [Closed](../SiteChrome/mobile-closed.png) and [open](../SiteChrome/mobile-open.png) |
| Gemini on slate | [1440px](opening.jpg) | [390px](opening-phone.jpg) |
| Sundance Inset | [1440px](offer.jpg) | [390px](offer-phone.jpg) |
| Full Lume | [1440px](process.jpg) | [390px](process-phone.jpg) |
| Survey | [1440px](survey.jpg) | [390px](survey-phone.jpg) |
| Who we are | [1440px](portrait.jpg) | [390px](portrait-phone.jpg) |
| City Frame | [1440px](contact.jpg) | [390px](contact-phone.jpg) |
| Lume Field | [1440px](footer.png) | [390px](footer-phone.png) |

These captures use the matching reduced-motion still. Check the moving compass, glass reflections and needle on the live page.

![How we work with the service-counter photograph in ink on the lume field](process.jpg)

![Who we are with the supplied color portrait on paper](portrait.jpg)

For a change to any row, compare the adjacent sections at laptop, tablet and phone sizes. Record the accepted choice here, update the owning component and replace its reference image in the same change. Keep alternative studies separate. Run the [website browser suite](https://github.com/rg-tx/30west-website/blob/main/tests/homepage.browser.mjs) in Chrome and WebKit against the candidate. It checks the two actual logo outlines, each image treatment, menu, actions, scrolling, motion and fallback.

## Scrolling and edges

- Each opaque section moves over the previous one on forward scroll and reveals it again on reverse scroll. Apply the effect on desktop and touchscreens through the Lume Field footer.
- Use native sticky positioning with a stable viewport height and measured panel heights. A tall panel reads to its end before it pins. Use a noninteractive one-pixel highlight, a narrow band of fine grain and a shadow along the incoming edge. Keep the surface behind the copy flat.
- Preserve normal reading order for reduced motion, keyboard navigation and fragment targets. A focused form error or receipt must stay visible. When measurement is unavailable, the sections follow ordinary document flow.
- Keep touch scrolling stable as mobile browser chrome expands and collapses. Measure the panel when its size changes and use the small viewport height. Avoid scroll-driven position writes and anchor correction within the moving stack.
- Check at 1440, 390 and 320 CSS pixels, and with a short landscape viewport. Scroll through both the first and final overlap in both directions. Follow a section link, then repeat with keyboard focus and reduced motion.

## Explorations

The Joy Braun poster is a reference for a full-color field, a single oversized message and subtle photographic grain. Keep it as a reference for future compositions. The current type stack is DIN Condensed with Barlow Condensed fallback, IBM Plex Sans and IBM Plex Mono. Alternative halftones, color treatments and wordmarks remain exploratory.
