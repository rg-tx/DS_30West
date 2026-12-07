# Controls

Buttons, the text link and form fields, with their states.

## Use it

- **Primary button** (`.w30-button`): the one thing the page is for. One per view. Sentence case, verb first: "Review my website".
- **Quiet button** (`.w30-button--quiet`): a second route, such as "Talk to the office".
- **Text link** (`.w30-link`): underlined in `accent`; on hover the text takes `accent-text`.
- **Field** (`.w30-field`): label above, `.w30-input`, then a hint or an error. Borders are `line-control`.

## States

- Hover changes color only. Focus is a 2px `focus-ring` outline, offset 3px (2px on fields).
- Sending: the label becomes "Sending" and a small needle hunts beside it until the request settles; it holds still under reduced motion. Set `aria-busy="true"`.
- Disabled: 55% opacity, `not-allowed`.
- Error: `aria-invalid="true"` turns the border `accent`; the message below starts with a small red-orange diamond and says what to fix. No filled box and no colored side rule.
- Sent: replace the form with a Plate holding a Track.

## Don't

- Fill a button with `accent`, add a shadow, or move a control on hover.
- Rely on the red border alone: an error always has its message, tied with `aria-describedby`.

## What the consumer provides

Standard `button`, `a`, `input`, `select` and `textarea` elements with the classes above. The `is-hover` and `is-focus` classes exist only to show states in the preview.
