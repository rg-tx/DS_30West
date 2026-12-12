# Controls

Use an action’s role in the visitor’s decision to set its visual weight. The same hierarchy applies on desktop and mobile.

[Responsive controls preview](preview.html)

## Choose an action

**Local copy candidate.** The hero’s second choice uses the underlined text-link treatment. Keep **How we work** in the header navigation.

| Tier | When to use it | Treatment | Examples |
| --- | --- | --- | --- |
| **Primary** | Advance the main task of the section or complete a form. Use at most one filled action in each decision group. | `.w30-button`. Fill with `button-bg` and set the label in `button-fg`. | **Contact us** in the consulting hero. **Send message** in the contact form. **Continue to request** and **Request a review** serve separate steps of the review flow. |
| **Secondary** | Offer a distinct, worthwhile alternative at that point. An export can be secondary on a page whose main task is reading. | `.w30-button.w30-button--quiet`. Use a transparent fill and a `text-primary` outline and label. | **Print or save as PDF** on the sample report. |
| **Tertiary** | Offer a next step that makes sense beside the content or a quieter route away from the main task. | `.w30-link`. Use a high-contrast text label with a thin accent underline on the page surface. | **Free website review** in the hero and footer, **Ask about a growth decision** beside the cost survey, and **Read a full sample report** beside the review example. |

A decision group is the set of choices a reader encounters together, such as the hero, a form, or a single report section. Review neighboring groups together at the point where stacked sections overlap. Leave a group without an action when the copy has already done its job. For example, the three How we work steps lead into the cost section in reading order. Keep those steps free of repeated contact links.

### Navigation and utility controls

Section jumps in [Editorial Index](../SiteChrome/README.md), report index links, the menu disclosure, **Photo credits**, and **Close** serve navigation or a utility task. Give them the weight appropriate to that job. Text controls can use the shared letter roll with their own treatments. Treat the mobile header’s final black **Contact us** row as a quick navigation route to the consultation form when counting primary actions. Icon-only **Menu** uses a named disclosure button with a visible open state.

## Desktop and mobile examples

| Where | Desktop | Mobile |
| --- | --- | --- |
| Consulting homepage | Pair a filled **Contact us** (`#talk`) with the underlined **Free website review** link (`/review/`) in the hero. Put the growth-decision text link by the data and **Send message** under the form fields. | Keep the button first. If both actions no longer fit, wrap the entire review link onto the next row. Retain its type size, underline and tap target. |
| Website review and sample report | Separate the opening **Continue to request** action from the final **Request a review** submission. The sample link stays with the content that explains what readers get. | Put the quick action under its field when a single row cannot fit. Keep the main request above supporting actions in reading order. Report export stays outlined and the finding index stays scannable. |

Check 1440, 390 and 320 px with real labels. Keep button targets at `control-height` (48 px) and other standalone targets at least `tap-target` (44 px). Leave clearance for focus rings. Longer links outside the hero can wrap at word boundaries. Skip additional arrows when their direction adds no information.

![The three CTA tiers side by side at 1440 px, with filled, outline and text treatments](desktop.png)

![The three CTA tiers and contact form states in one column at 390 px](mobile.png)

## Labels, semantics and states

- Use a real link with `href` for a destination, even when it looks like a button. Use a real button for submitting, opening, closing, toggling or printing. Use sentence case and name the result. **Continue to request** advances to the form. **Request a review** submits it.
- On hover and keyboard focus, the shared spring cascade rolls the visible letters and swaps a decorative arrow when present. Keep the control’s accessible name, box and destination stable. Let a touch activation work immediately and keep the focus outline visible under reduced motion. Suppress the letter roll and arrow swap when the visitor requests reduced motion.
- Use `button-bg`, `button-fg`, `text-primary` and `accent` for their intended roles. Reserve the accent for marks such as an underline. Keep the focus indicator as a 2 px `focus-ring` outline with a 3 px offset, or 2 px on fields.
- Add visible labels to fields and tie a hint or error to the field with `aria-describedby`. Use `line-control` for the field border and `aria-invalid="true"` with a plain-language error when validation fails.
- While a request is pending, disable duplicate submission and show a short status. The live contact form keeps its button label and says “Sending your message…” separately. Move focus to a visible error on failure and keep the entered data for retry. After the server accepts the request, move focus to the visible receipt. “Message sent” confirms intake and the copy sets the expectation of a later reply.

## Implementation

Load the shared tokens and component bundle. Author labels as readable text and mark decorative SVGs `aria-hidden="true"`. Apply `ThirtyWest.cascade()` after inserting controls or restoring a changed label. The enhancer splits the visible label into decorative glyphs, retains or sets the accessible name, and leaves plain text and native actions available without animation. Use `data-cascade-label` on the label inside a richer link, such as a report index row, to keep its supporting details intact.

```html
<a class="w30-button" href="#talk">Contact us</a>
<button class="w30-button" type="submit">Send message</button>
<button class="w30-button w30-button--quiet" type="button">Print or save as PDF</button>
<a class="w30-link" href="#talk">Ask about a growth decision</a>
```

See the [live homepage](https://30west-review.rmgtx.workers.dev/), [website review](https://30west-review.rmgtx.workers.dev/review/) and [sample report](https://30west-review.rmgtx.workers.dev/sample-report.html).
