# CompassViews

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

The four named cameras on the compass, rendered from the one scene. Use a view instead of modelling a new object.

## Use it

- `view-hero` on the home page; `view-top` at small sizes and on the thank-you screen; `view-side` as a low band image on an inner page; `view-macro` for a close detail.
- On every page but Home, ship the view as a still: render it once in the lab (`?view=…&poster=1`), in light and dark, and place it with the Compass markup minus the canvas.

## Don't

- Run these four live on a real page. The preview does so only to prove they come from one scene; the budget is one live scene per page.
- Crop a view so the needle or the 30° sector leaves the frame.

## What the consumer provides

A still per theme for the chosen view, an `aria-label` that says what it shows, and the Compass styles.
