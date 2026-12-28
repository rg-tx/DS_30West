# Scale

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

A hairline rule with graduated ticks, taken from the compass bezel: a minor tick every `tick-pitch`, a major tick every fifth. It is how 30West draws a line.

## Use it

- As a section head: the Scale, then a mono index and an eyebrow on one line (`.w30-head`).
- Above each column of a Register, and along the top edge of a dial band.
- On a dial band use `.w30-scale--signal`: major ticks in lume, as on the dial.

## Don't

- Use it for every divider. Inside a section, plain 1px `line` rules separate rows; the Scale marks a new section or a measured thing.
- Stack two Scales within one screen height, or label ticks with numbers that measure nothing.

## What the consumer provides

An empty `div.w30-scale`. The index is the section's order on the page, two digits.
