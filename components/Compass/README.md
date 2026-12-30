# Compass

The opening: the compass on a pale studio floor, one headline, one sentence and one button.

**Move:** The compass drifts, and its needle leans toward the pointer.

**Used on:** the homepage opening

- Keep the compass, how it moves and the headline.
- The first screen holds the bar, the compass, the headline, the sentence and both links, down to a phone of 320 by 568. If the sentence changes, check that size first.
- The sentence breaks into the same five lines at every size, from 16px on the shortest phone to 19px. Its width is set in its own type size, so the lines hold when the type changes.
- On a short phone the compass gives up the paper around it first, then its size. `--lab-frame` is the room it has and `--wide-frame` is how large it is. Change it only there, so the live compass and the still picture stay on top of each other.
- Beside the compass, the words stand in the middle of the sheet and never touch the instrument.
- The live compass comes from the Compass Lab. Never edit `compass.min.js` or `gemini-hero.css`: they are generated there. `opening.css` holds the layout around it.
- A still picture shows first, and stays with reduced motion, Save-Data or no WebGL.
- See [the 3D guide](../../1-3d-system.md) for how the instrument is made.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
