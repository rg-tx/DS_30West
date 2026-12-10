# Accessibility and changes

The consulting homepage combines warm paper, ink, a Full Lume process section and a warm-paper City Frame contact form. The following figures are the recorded palette checks. Each color token includes its source ratio.

## Reading and interaction on the office page

- Give each section an informative heading and keep its content next in the reading order. Check the order again in the single-column layout.
- Use visible labels for required Name, Email and message fields. Mark Business type and Company name optional. Focus the receipt after a confirmed send, or the error with a retry path after a failure.
- Preserve visible focus on links, fields and buttons. Editorial Index supports Escape and moves focus to the chosen section. The Photo credits dialog returns focus to its opener when closed.
- Keep the compass still and the sections in normal flow under reduced motion. The mobile nav links, section reading order and direct email fallback stay available with JavaScript off.

## Recorded palette comparisons

| Pair | Light | Dark | Fix in this system |
| --- | --- | --- | --- |
| Red-orange as text (the text link on hover) on `surface-page` and `surface-band` | 4.2:1 and 3.8:1 | 5.5:1, passes | The system sets no red-orange text: the link hover is the spring cascade, with no color change. `accent` is for marks only, which need 3:1 (4.2:1 and 3.8:1 light; 5.5:1 and 5.2:1 dark). |
| Placeholder text: `text-muted` at 80% opacity on `surface-field` | 3.9:1 | 4.9:1 | Use `text-muted` at full strength (6.3:1). |
| Field borders: `line` on `surface-field` | 1.5:1 | 1.5:1 | Use `line-control` on inputs, selects and text areas (3.4:1 and 3.6:1). `line` stays for decorative rules. |

The recorded comparisons include passing contrast ratios for the focus rings (`focus-ring` 17:1 light, 13.4:1 dark) and the button label on its fill (17:1 light, 15.6:1 dark). Two marks sit just under 3:1 and are treated as decoration, not information: `tick-minor` on `surface-band` in the light theme (2.96:1; it is 3.3:1 on `surface-page` and 3.3:1 or better in dark), and the red half of the sending needle on the bone button inside a dial band (2.8:1). The major ticks, the black half of the needle and the word "Sending" carry the reading. `signal` on light grounds is ink, because lume on off-white would be 1.3:1.

## Earlier design-system migration

These notes describe the earlier conversion of the website review and reports. The [system guide](README.md) covers the current homepage compositions.

- **Removed:** the tilted report card and its shadow; all shadows and elevation; callouts with a colored left bar; icons above steps; the white "paper" palette.
- **Reframed:** the page is a landing page for the office. The primary action is a conversation; the website review is a smaller first step, not the purpose of the page.
- **Added components:** Scale, Course, Footings, Plate, Track, Readout and Gauge, Register, ConversationBand, header and footer, the needle glyph, a quiet button, the sending state, and the HomePage template.
- **Heading font:** DIN Condensed Bold stays first, as on the site. Barlow Condensed 700 (self-hosted) is the fallback wherever DIN Condensed is not installed, which is every non-Apple device. It sets about 13% wider, so a headline can take one more line there than in DIN Condensed: check both.
- **Body and mono fonts:** IBM Plex Sans and IBM Plex Mono (self-hosted) replace the system stacks.
- **Wordmark:** the needle is now a little taller than the letters and has a pivot hole; a small-size form without the pivot covers anything under 100px. Letter spacing is evened out.
- **Buttons:** one hover for all three levels, the spring cascade. The color-change hovers are gone, and `button-bg-hover` with them.
- **Headline scale:** `display-xl` is 78px (was 94px); `display-sm` is 32px (was 35px).
- **Added colors:** `line-control` (above), `signal`, `tick-major`, `tick-minor`, `graticule`.
- **Merged:** small text sizes into `small`; mono sizes into `mono-sm` (13px, in the page) and `mono-xs` (12px, on a drawing); eyebrow tracking to .14em.
- **Placeholder opacity:** 0.8 to 1. **Disabled opacity:** 0.7 to 0.55, with `not-allowed`; the 0.7 `progress` state is now Sending.
- **Removed colors:** the `-inverse` family (`surface-inverse`, `text-inverse`, `text-inverse-muted`, `line-inverse`, `focus-ring-inverse`), because a dial band sets `data-theme="dark"` and every token resolves again inside it; `surface-tint`, because nothing is filled with a tint (the site's unused `#E6E6E1` went with it); `accent-text`, because the system sets no red-orange text; `button-bg-hover`, because no button changes color on hover.
- **Motion tokens:** the timings of the spring cascade, the arrow swap, the press and the sending needle are now the `motion-*` and `ease-*` tokens in `dynamics`. Nothing moves differently.
