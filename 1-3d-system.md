# 3D system

> **Scope** — This is the standalone studio study. For the consulting homepage, follow the [current Compass specification](components/Compass/README.md) and [Gemini Hero Macro](https://github.com/rmgtx/30west-compass-lab/blob/7d1a108/docs/gemini-hero.md). They take precedence for the surface, composition, steady motion and on-dial markings.

Every 3D object on 30West is a precision instrument photographed in one studio. The compass in the hero is the first, and it sets the standard the rest of the system is held to. Anything that follows sits in the same room, under the same lights, made of the same materials, so two objects could stand side by side on one table. The tokens for all of this live in the `material`, `lighting`, `camera`, `dynamics` and `render` families.

## Principles

1. **Truthful.** The object behaves like the real instrument. The compass needle rests on N of its own dial, and the whole instrument is turned 30° west on the table, so needle and N sit where the logo's needle points. Never fake a reading for effect. This is the visual form of the voice rule: honest about limits.
2. **One studio.** Light theme is a high-key studio set with a soft ground shadow (`light-key-light`, `light-room-light`, `light-exposure-light`). Dark theme is black on black with one long light low behind and a thin rim (`light-key-dark`, `light-room-dark`, `light-exposure-dark`). Tone mapping is Neutral so the red-orange keeps its value. A theme switch relights the scene; it never swaps to a different object.
3. **One material library.** Build only from `mat-case`, `mat-grip`, `mat-bright-cut`, `mat-steel`, `mat-dial`, the baked print materials, the three enamels and `mat-crystal`. No plastics, no wood, no brass, no glow.
4. **One red-orange element.** Exactly as in 2D, the accent appears once per object: on the compass, the north half of the needle and the 30° bezel sector that points the same way. A new object gets one red-orange part and no more.
5. **Still first.** The page always paints a still image first and keeps it whenever the live scene cannot run well. The still and the live scene at rest must match exactly, so the swap does not jump.
6. **Calm motion.** Everything is spring-damped and settles. The object responds to the reader (pointer, finger, scroll) and is otherwise still, apart from a faint nudge every few seconds. Nothing loops or spins.
7. **Never in the way.** Text never overlaps the object. The object never carries information that is not also in the text.
8. **Object and drawing.** Anything said about an object is drawn over it in the drawing layer (an arc, a tick, a leader, a mono label), never modelled into the scene. Nothing in 2D imitates the object in return.

## The lens

- Field of view 26° across the object box; the canvas and still overhang that box by `object-overhang` (14%) on each side so the ground shadow fades out instead of being cut.
- Depth of field focused on the pivot (`view-*` aperture), with `render-blur-max` as a ceiling, and fine film grain (`render-grain`).
- Four named views, shown rendered in CompassViews. Use the view that fits the job rather than modelling a new object:

| View | Token | Use it for |
| --- | --- | --- |
| Hero | `view-hero` | The home page: three-quarter view, needle and bezel readable. |
| Top | `view-top` | Small sizes, the thank-you screen, social and icon crops. No blur. |
| Side | `view-side` | A low, turned band image on an inner page. |
| Macro | `view-macro` | A close detail of bezel and needle: About, craft moments. |

## 2D marks on a 3D object

The 30° turn is marked in the page, not in the scene: an arc from straight up round to the north arrowhead, a short tick at straight up, a dot at the end, and the label "30° W". Draw them in an SVG over the canvas (`.turn-marks`), positioned in percent of the object box, with:

- arc, dot: `accent`, 1.5px, `vector-effect: non-scaling-stroke`, round caps;
- tick: `text-muted`;
- label: `mono-sm` bold, `text-muted`.

Annotate any object the same way. Keep to one annotation per object, and make it state a fact about the object.

The markup holds the resting positions for the still; the live scene projects the bezel each frame and moves the marks with the case.

## Motion

All values are in `dynamics`.

- **Entrance** (`dyn-entrance`): the case squares up to the page, holds, then turns 30° west until N comes under the needle, with a small overshoot (to 31°). The needle keeps its direction on the page while the dial turns under it, and the label counts 0° W to 30° W. It plays once, after the still has been swapped out.
- **Pointer and finger:** the needle leans up to `dyn-needle-lean` toward the pointer, the case up to `dyn-case-lean`. On touch the lean follows the finger only while it is down.
- **Tap:** a tap or click on the compass flicks the needle (`dyn-flick`). The needle is clamped to `dyn-needle-limit`.
- **Scroll:** scrolling swings the needle, nods the case (`dyn-spring-nod`) and tips it back as the hero leaves (`dyn-scroll-tip`, doubled on touch).
- **Idle:** a resting needle on screen gets a faint nudge (`dyn-idle-nudge`).
- **Never:** motion sensors, permission prompts, autoplaying loops, or motion that continues once the object is off screen.

## When the live scene runs

Show the still, and only start the live scene when all of these hold:

1. The reader has not asked for reduced motion.
2. Data saver is off.
3. The browser has WebGL2.
4. The page has finished loading and the browser is idle.
5. The scene's first frame really drew (it reads one pixel back). If not, it retries once without edge smoothing, and otherwise leaves the still.

While running, the scene:

- draws only while something is moving, and stops when the object leaves the screen (IntersectionObserver);
- never draws more than `render-pixel-budget` pixels, with device pixel ratio capped at 2;
- steps down `render-quality-steps` if the average frame is slower than 1/42 s, rather than dropping frames;
- relights when `data-theme` changes on `<html>`.

Add `?check` to a page address to print, under the object, whether the still or the live scene is showing and why.

## Budgets

| What | Budget | The compass today |
| --- | --- | --- |
| Live scenes per page | `render-scenes-per-page`: 1 | 1 |
| Engine and scene script | `render-js-budget`: 200KB compressed, after first paint | 766KB, 162KB with Brotli |
| Baked artwork | `render-texture-budget`: 200KB | 170KB, four webp maps |
| Still | `render-still`: 1600px webp, about 100KB | 114KB light, 93KB dark |

When a second object is built, split the bundle: one shared engine module (three.js, studio, lens, motion) cached across pages, and a small module per object.

## Accessibility

- The object's box is `role="img"` with an `aria-label` that says what it shows ("A compass turned 30 degrees west, with those 30 degrees marked in red. Its needle rests on north.").
- Stills inside it are `alt=""`; the canvas and marks are `aria-hidden` and `pointer-events: none`.
- The host keeps `touch-action: pan-y` so a finger on the compass still scrolls the page.
- Reduced motion keeps the still, with its marks, for good.

## Building or changing an object

The compass is built in the site repository under `compass-lab/` (`compass.js` for the scene, lens and motion; `art.js` for surface maps and lights; `bake/` for dial and bezel lettering, which needs DIN Condensed on Reed's Mac). The lab page takes `?theme=dark`, `?t=6` to freeze time, `?view=top|side|macro`, `?poster=1` for a transparent still and `?probe=1` for a frame rate. Rebuild the bundle with esbuild, check the staged page, then copy `assets/compass/` into the site. A new object follows the same path and the checklist below.

### New object checklist

- Uses only the material library and the studio lights; looks right next to the compass in both themes.
- Exactly one red-orange part.
- Physically plausible at rest and in motion.
- Has light and dark stills that match the live scene at rest.
- Runs within the budgets, behind the same gate, with the same fallbacks.
- Has an `aria-label` and carries no information that is not in the text.
- Checked on a real phone and in Safari before it ships (the compass still needs this).
