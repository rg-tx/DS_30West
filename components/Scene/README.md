# Scene

A photograph cut into layers, with its title standing between them.

**Move:** Layers move at different speeds as you scroll, and line up exactly when the scene reaches the top.

**Used on:** Our firm, the principles, How we work, Contact us

- `--px` is one pixel of the artwork. Size everything in the scene with it, so the picture and the title scale together.
- `data-depth` is how far a layer moves: 0 is fixed to the page, .5 is far away. `data-approach` sets a gentler value on the way in.
- Something in the picture should pass in front of the title or stop at its edge. That is what makes it a scene and not a photo with words on it.
- Cut a layer so the picture is complete at rest. With reduced motion, that is what people see.
- Add `data-covered` to a layer whose lower edge is hidden behind another one.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
