# Consulting homepage

The homepage helps an owner of an established business decide whether to start a consulting conversation. Use the live page to review the complete composition. The in-repo [homepage snapshot](../../examples/homepage/README.md) shows the earlier website handoff. [Live example](https://30west-review.rmgtx.workers.dev/)

| Order | Approved composition |
| --- | --- |
| Header | [Editorial Index](../SiteChrome/README.md) with one menu icon on mobile |
| Opening | Warm-paper [compass](../Compass/README.md), “Grow beyond the next sale.” and one primary Contact us action |
| What we do | [Sundance Inset](../Offer/README.md) with two services and red line icons |
| How we work | [Full Lume](../Method/README.md) with the service-counter photograph and three steps |
| Costs rise | [Signal](../SurveyChart/README.md#signal-on-the-consulting-homepage) with a sourced finding and a contextual growth-decision link |
| Who we are | [Travis Fairbairn and the 30West team](../Office/README.md) |
| Contact us | [City Frame](../ConversationBand/README.md) with one submission action and a focused receipt |
| Footer | [Lume Field](../SiteChrome/README.md) with the large approved wordmark, Free website review and Photo credits |

## Scrolling and edges

- Each opaque section moves over the previous one on forward scroll and reveals it again on reverse scroll. Apply the effect on desktop and touchscreens through the Lume Field footer.
- Use native sticky positioning with a stable viewport height and measured panel heights. A tall panel reads to its end before it pins. Use a noninteractive one-pixel highlight, a narrow band of fine grain and a shadow along the incoming edge. Keep the surface behind the copy flat.
- Preserve normal reading order for reduced motion, keyboard navigation and fragment targets. A focused form error or receipt must stay visible. When measurement is unavailable, the sections follow ordinary document flow.
- Keep touch scrolling stable as mobile browser chrome expands and collapses. Measure the panel when its size changes and use the small viewport height. Avoid scroll-driven position writes and anchor correction within the moving stack.
- Check at 1440, 390 and 320 CSS pixels, and with a short landscape viewport. Scroll through both the first and final overlap in both directions. Follow a section link, then repeat with keyboard focus and reduced motion.

## Explorations

The Joy Braun poster is a reference for a full-color field, a single oversized message and subtle photographic grain. Keep it as a reference for future compositions. The current type stack is DIN Condensed with Barlow Condensed fallback, IBM Plex Sans and IBM Plex Mono. Halftone studies, compass glass and other color or wordmark variants remain exploratory.
