# Course

> Not used on the website. Kept from the earlier design for reports and workshops. Its styles are in `components/bundle.css`, not in `dist/30west.css`.

A route plotted from where someone is toward where they want to be: numbered waypoints, legs between them, and the goal marked with the needle. It is the system's one way to draw a sequence.

## Use it

- For how the office works with an owner, the path of an opportunity, the plan for an initiative, or the five findings of a website review.
- A solid leg is known. A dashed leg is not yet known: it depends on what is found. The key under the plot always says what solid and dashed mean in this drawing. The dotted line is the direct bearing to the goal.
- The route may stop short of the goal. It shows direction, not a guarantee of arrival.

## Don't

- Label legs with degrees, distances or any number that is not real.
- Use it as decoration with no steps behind it, or plot more than seven waypoints.
- Recolor it: legs are `text-primary`, and the only red-orange is the north half of the goal needle.

## What the consumer provides

An inline `svg.w30-course` (viewBox 600 by 264) with: the `grat` pattern rect, one `.bearing` path from origin to goal, `.leg` paths (add `.q` for dashed), a `.origin` circle, a `.node` rect and `.num` text per waypoint, the goal needle group, `.cap` captions and a `.key`. Copy the preview and move the points. Describe the route in the SVG's `aria-label`, and always pair it with a ledger (`ol.w30-ledger`) that carries the same steps in words.
