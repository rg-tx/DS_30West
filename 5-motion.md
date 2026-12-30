# How 30West moves

Movement has a job here: it shows how something works. A needle finds its number. A wait of 48 hours folds up to 5 minutes. If a move explains nothing, leave it out.

## Three kinds, and no others

**1. Depth.** Photographs are cut into layers that travel at different speeds as you scroll. They follow your hand, so they have no time or curve. They line up exactly when the scene reaches the top of the window.

**2. Arrivals.** Each section makes one move, once, the first time you see it.

| Section | Its one move | Time | Curve |
| --- | --- | --- | --- |
| Our firm | Layers separate as you scroll, then the sunlight climbs across the large words | yours | none |
| It shouldn’t all rest on you | The beam leans on one thin column, then three columns rise and lift it level | `move-arrive` each, one `move-beat` apart | `ease-arrive` |
| How we help | Three walls slide past each other as you scroll, each carrying its words | yours | none |
| The example | A sheet 48 hours wide is laid out, then folds up to 5 minutes | a little over 3 seconds | several, below |
| What to expect | Three steps rise into place as you scroll | yours | none |
| Cash pressure | The needle travels from zero to the number | `move-arrive-wide` | `ease-land` |
| Our team | Each person rises once from behind the foot of their opening, one after another | `move-arrive-wide`, one `move-beat` apart | `ease-arrive` |
| Our partners | The photo slides left once into its line | `move-arrive-wide` | `ease-arrive` |
| Free review | A folded sheet is pulled open from the left, one panel after another | four of `move-arrive`, one `move-beat` apart | `ease-swing` |
| Contact | The sheet stands up and its shadow runs out | `move-arrive-wide` | `ease-arrive` |
| Footer | The needle swings from north to 30° west | `move-arrive-wide` | `ease-land` |

**3. Answers.** When you point at a button or a link, or reach it by keyboard, its letters roll up one after another and its arrow slides through once. Where nothing should move, the line under it gets heavier at once. A text field answers with its cursor and a heavier line.

The compass is the one thing that keeps moving by itself. Nothing else loops.

## Times and curves

They live in `tokens.json` under `dynamics`, and `/system/` plays them side by side. Pick by what is happening.

| What is happening | Time | Curve |
| --- | --- | --- |
| A letter rolls | `motion-roll` 600ms, 26ms apart (`motion-stagger`) | `ease-spring` |
| An arrow slides through | `motion-swap` 500ms | `ease-settle` |
| A small mark answers | `move-answer` 220ms | `ease-arrive` |
| A small panel opens | `move-frame` 320ms | `ease-frame` |
| A line draws | `move-draw` 420ms | `ease-arrive` |
| A sheet grows from its base | `move-arrive` 560ms | `ease-arrive` |
| A folded sheet opens | `move-arrive` 560ms for each panel | `ease-swing` |
| A result lands | `move-land` 520ms | `ease-land` |
| A wait passes | `move-wait` 900ms | steady |
| A wait folds up | `move-squeeze` 1300ms | each pleat eases in and out |
| Something large arrives | `move-arrive-wide` 900ms | `ease-arrive`, or `ease-land` for a needle |

Two curves go past their mark and come back. `ease-land` is for a needle finding its mark or a result landing, once in a section. `ease-spring` is only for the letters.

## Rules

- Things move the way they would if they were real. A sheet stands up from its base, a needle turns on its pivot and a line draws the way you read.
- Headings and paragraphs do not fade in, slide in or type themselves out.
- Move with `transform`, `clip-path` or `opacity`. Nothing that shifts the text around it.
- Never take over scrolling.
- Never put a move between a reader and a form.

## How an arrival is built

The page always holds the finished picture. The script only sets the start of the move.

1. Put `data-arrive` on the element. If only a part of it moves, name that part, `data-arrive=".footer-study-mark"`, so the move starts when the part is in view. Where the words stand at the foot of the part, add `data-share=".98"`: the move then waits until nearly all of it is in view.
2. In the component's `style.css`, inside `@media (prefers-reduced-motion: no-preference)`, write how it looks before it arrives: `.cs-dial[data-waiting] .cs-pointer { transform: rotate(0deg); }`
3. Put the transition on the element itself, with tokens.

`Base/script.js` adds `data-waiting` to things that are still below the window, and takes it off when they are seen, focused or printed. After a reload or going back it waits for the page to load first, so nothing in view plays again. With no script, with reduced motion, or if anything goes wrong, the reader sees the finished picture.

A longer story, like the intake, has its own script. It follows the same rule: the finished drawing is in the page. It also has to survive real reading. It never hides its words, it ends within five seconds, and when someone reads on without stopping it hurries to its end instead of breaking off.

## Check it

Watch a new move while you scroll at a normal reading speed, because that is how most people will meet it. Then look at a new move at full speed, then at a tenth of the speed. Check it with reduced motion on, with scripts off, when you scroll past it fast and when you arrive by a link into the middle of the page.
