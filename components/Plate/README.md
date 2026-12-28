# Plate

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

A document shown as a drawing sheet: flat on the page, framed in one hairline, closed by a title block. It replaces the tilted white report card.

## Use it

- To preview a report, an opportunity brief or an initiative summary: anything 30West hands a person.
- Top to bottom: a plot (usually a Course), a ledger of numbered rows, then the title block with who it is for, when it was issued, the sheet count and the logo.
- On `surface-page` or inside a dial band; it takes the ground it sits on.

## Don't

- Tilt it, shadow it, round it or fill it white. It is a drawing, not a card.
- Put more than one Plate in a view.
- Put figures about money, returns or rates in the title block or ledger.

## What the consumer provides

`figure.w30-plate` containing `.w30-plate-plot` (an SVG), `ol.w30-ledger` (each `li`: `.w30-n` number, title with optional `small` category, a `.w30-gauge`) and `dl.w30-titleblock` (three label and value cells, then `.mark` with the inline logo). Give the figure an `aria-label`.
