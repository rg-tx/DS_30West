# Accessibility and changes

Every text and background pair was checked against WCAG 2 AA in both themes. Ratios are listed in each color token's usage note.

## Pairs on the live site that miss AA

| Pair | Light | Dark | Fix in this system |
| --- | --- | --- | --- |
| Red-orange as text (the text link on hover) on `surface-page` and `surface-band` | 4.2:1 and 3.8:1 | 5.5:1, passes | Use `accent-text` (`needle-600`, 5.1:1 and 4.9:1) for red-orange text. `accent` stays exact for marks, which need only 3:1. |
| Placeholder text: `text-muted` at 80% opacity on `surface-field` | 3.9:1 | 4.9:1 | Use `text-muted` at full strength (6.3:1). |
| Field borders: `line` on `surface-field` | 1.5:1 | 1.5:1 | Use `line-control` on inputs, selects and text areas (3.4:1 and 3.6:1). `line` stays for decorative rules. |

Everything else passes in both themes, including the focus rings (`focus-ring` 17:1 light, 13.4:1 dark), the button label on its fill and on hover, and `tick-minor`, which holds 3:1 on every surface. `signal` on light grounds is ink, because lume on off-white would be 1.3:1.

## What changed from the site

The site was the starting point, not the limit. The 2D layer is redesigned (see Drawing layer); these are the concrete differences.

- **Removed:** the tilted report card and its shadow; all shadows and elevation; callouts with a colored left bar; icons above steps; the white "paper" palette.
- **Reframed:** the page is a landing page for the office. The primary action is a conversation; the website review is a smaller first step, not the purpose of the page.
- **Added components:** Scale, Course, Footings, Plate, Track, Readout and Gauge, Register, ConversationBand, header and footer, the needle glyph, a quiet button, the sending state, and the HomePage template.
- **Heading font:** DIN Condensed Bold stays first, as on the site. Barlow Condensed 700 (self-hosted) is the fallback wherever DIN Condensed is not installed, which is every non-Apple device. It sets slightly wider; check the hero headline still sets in two lines there.
- **Body and mono fonts:** IBM Plex Sans and IBM Plex Mono (self-hosted) replace the system stacks.
- **Wordmark:** the needle is now a little taller than the letters and has a pivot hole; a small-size form without the pivot covers anything under 100px. Letter spacing is evened out.
- **Buttons:** one hover for all three levels, the spring cascade. The color-change hovers are gone; `button-bg-hover` is kept but unused.
- **Headline scale:** `display-xl` is 78px (was 94px); `display-sm` is 32px (was 35px).
- **Added colors:** `accent-text`, `line-control` (above), `signal`, `tick-major`, `tick-minor`, `graticule`.
- **Merged:** the home page's unused `#E6E6E1` tint into `surface-tint`; small text sizes into `small`; mono sizes into `mono-sm`; eyebrow tracking to .14em.
- **Placeholder opacity:** 0.8 to 1. **Disabled opacity:** 0.7 to 0.55, with `not-allowed`; the 0.7 `progress` state is now Sending.
- **Computed:** `button-bg-hover` stores the result of the site's `color-mix()`, which tokens cannot hold.
