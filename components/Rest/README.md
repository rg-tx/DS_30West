# It shouldn’t all rest on you

A wide beam, “Your business”, resting on one thin black column, “You”, and on three wide ones.

**Move:** The beam leans on You alone. Three columns rise out of the floor, one beat apart, and lift it level.

**Used on:** the homepage, `#rest`

- Everything is a flat shape: beam, columns, wall, floor and their shadows. No picture, no gradient.
- You is the thin one. The three supports are always wider, and You stays when they arrive.
- Size everything in the picture with `--px`, one pixel of the drawing. Phones have their own drawing and their own `--px`. The title and the beam start on the page column at every width. Past 1440 the scene grows from there to the right, and the beam always runs off that edge.
- The move waits until the columns are in view down to their feet (`data-share=".98"`), because their names stand there. Any earlier, and the beam is level before anyone can read who holds it.
- Hard spaces tie the last three words of the paragraph together, so no word is left alone on a line.
- Each shadow belongs to its shape and moves with it. `--fall` and `--floor-fall` say how far it falls, and the sun sets the angle.
- The beam only leans down and to the right, three degrees at most, so it never comes near the words above it.
- The columns stand behind the floor and the beam. That is what hides them before they rise, so keep that order.
- Move the beam with `rotate` and `transform`. Safari’s engine does not redraw a move made with a setting of our own (`@property`): the beam jumps level at once.
- The picture is read out as one sentence. If a word on it changes, change `aria-label` too.
- White words on the blue pass only because they are large. The paragraph is ink.
- With reduced motion, no script or in print, the beam is level on all four columns.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
