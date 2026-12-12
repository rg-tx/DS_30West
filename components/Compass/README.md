# Compass

## Consulting homepage

**Local copy candidate.** The filled **Contact us** action leads to `#talk` and the underlined **Free website review** link leads to `/review/`. They retain the 14° and 8° westward needle responses respectively. Wrap the whole review link to a new row when needed. Preserve the shared [control sizes](../Controls/README.md).

Use [Gemini Hero Macro](https://github.com/rmgtx/30west-compass-lab/blob/57257a0/docs/gemini-hero.md) for the current camera, materials, runtime, posters and handoff. The instrument sits on matte dark slate. Match the key light, case shadow, grain and focus across glass, metal and the slab. Preserve the slow ambient orbit, fluid needle and moving reflection. Pause when covered and retain the matching poster during reduced motion, data saving or WebGL failure.

The header and opening fill at least the small viewport. Keep the copy clear of the right-hand bezel. Center the dial above the copy through 720px. Use `fluid-hero-title` for the wide composition and `fluid-hero-title-stacked` for the stacked one. On the stacked title, reset text stroke to zero, text shadow to none and paint order to normal. Both lines share the same 700 weight. Keep the bearing on the instrument and the text actions in the page. [Homepage composition](../HomePage/README.md)

---

## Archived standalone compass

The remaining notes describe the original square preview with a separate 30° W overlay.

### Standalone uses

- In the archived website-split example as its single live scene.
- As a still on inner pages that need the instrument as an object. Pick a camera view from the 3D system. Use the approved wordmark artwork for the homepage share card. [Share artwork](../../assets/Logos/README.md#homepage-share-card)

### Standalone constraints

- Run two live scenes on one page, or run it where text overlaps it.
- Recolor it, add a second red-orange element, or animate it on a loop.
- Use it as a control. It is decoration with a descriptive label.

### What the consumer provides

1. **Markup.** A square host `.compass3d` with `role="img"` and an `aria-label`, holding: two `<img class="still light|dark">` (`alt=""`, 1600px), one empty `<canvas>`, the `.turn-marks` SVG (arc path, tick line, dot circle, in percent of the box) and a `.turn-label` span reading `30° W`. Copy it from the preview.
2. **Styles.** The `.compass3d` rules from the preview: still and canvas overhang the box by `object-overhang`, the canvas is hidden until the host gets `is-live`, the dark still shows under `[data-theme="dark"]`, marks use `accent` and `text-muted`.
3. **Files.** `runtime/compass.min.js` (three.js r187 plus the scene, an ES module; keep `three-LICENSE.txt` beside it), and the four baked maps `dial-color`, `dial-mask`, `bezel-color`, `bezel-mask` (`.webp`) in one folder.
4. **The gate.** Only when reduced motion and data saver are off and WebGL2 exists, after load and on idle: `const { mountCompass } = await import('/assets/compass/compass.min.js')`.

### mountCompass(host, options)

| Option | Default | Meaning |
| --- | --- | --- |
| `assets` | `./textures/` beside the script | Folder URL holding the four baked maps. |
| `entrance` | full | `'still'` starts from the still's resting pose so the swap does not jump; then call `enter()`. |
| `checks` | on | `false` ignores lab address parameters (`?t`, `?view`). Always `false` on the site. |
| `reducedMotion` | from the media query | Forces the static pose. |
| `themeRoot` | `document.documentElement` | Element whose `data-theme` the scene follows. |

It resolves to an object with `enter()` (play the entrance), `fps()`, `quality()` (1, 0.75 or 0.5), `smoothed()` (false if it fell back to no edge smoothing), `invalidate()` and, for tests, `advance(seconds)`, `drawMs()`, `sim`, `renderer`, `scene` and `camera`. It throws if the first frame draws nothing; leave the still up on any rejection and add `is-live` to the host only on success.

### Accessibility

The label describes the picture; stills are `alt=""`; canvas and marks are `aria-hidden` with `pointer-events: none`; the host keeps `touch-action: pan-y`. Reduced motion keeps the still.
