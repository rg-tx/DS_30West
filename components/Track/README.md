# Track

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

A scale with a stage at each major tick, a heavier line through what is done and the needle over where things stand now.

## Use it

- On the thank-you screen and in follow-up email, to show a review moving from request to report.
- In office tools, for an opportunity or initiative moving from conversation through evaluation, structure, execution and follow-through.
- Three to six stages. An optional mono line under a stage says something specific and true: a time, a count, who has it.

## Don't

- Show a percentage, a countdown or an estimate the office cannot stand behind.
- Use it as navigation. It reports; it is not clickable.

## What the consumer provides

`ol.w30-track` with an `aria-label`; each `li` holds the stage name and an optional `small`. Add `is-done` to finished stages and `aria-current="step"` to the current one. On black the done line is lume (`signal`).
