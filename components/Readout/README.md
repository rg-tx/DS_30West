# Readout

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

A row of label, value and note, divided by hairlines and read like an instrument panel. The Gauge beside it shows effort in three bars.

## Use it

- For the qualities of a finding or an opportunity: effort, confidence, evidence, stage, who is responsible.
- Values are words in `display-sm`. The note, in mono, says what the value rests on, so a reader can judge it.
- Gauge: one bar is a small change, two a moderate change, three empty gray bars mean discovery first.

## Don't

- Show returns, rates, prices, balances or any projected figure. If a value would be money, it does not belong in a Readout.
- Use more than four cells, or a value longer than three words.

## What the consumer provides

`dl.w30-readout` with one `div` per cell (`dt`, then `dd` with an optional `small`). Gauge: `span.w30-gauge` holding `.w30-gauge-bars` (three `i`, with `on` or `q`) and the effort in words.
