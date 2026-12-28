# How 30West moves

Movement has a job here: it shows how something works. A needle finds its number. A wait of 48 hours folds up to 5 minutes. If a move explains nothing, leave it out.

## Three kinds, and no others

**1. Depth.** Photographs are cut into layers that travel at different speeds as you scroll. They follow your hand, so they have no time or curve. They line up exactly when the scene reaches the top of the window.

**2. Arrivals.** Each section makes one move, once, the first time you see it.

| Section | Its one move | Time | Curve |
| --- | --- | --- | --- |
| Our firm, Principles | Layers separate as you scroll | yours | none |
| Intake story | A sheet 48 hours wide is laid out, one person does the job, and the sheet folds up to 5 minutes | under 5 seconds | several, below |
| How we work | Three steps rise into place as you scroll | yours | none |
| Cash pressure | The needle travels from zero to the number | `move-arrive-wide` | `ease-land` |
| Our team | Travis rises once from behind the sill, when you can see it happen | `move-arrive-wide` | `ease-arrive` |
| Contact | The sheet stands up and its shadow runs out | `move-arrive-wide` | `ease-arrive` |
| Footer | The needle swings from north to 30° west | `move-arrive-wide` | `ease-land` |

**3. Answers.** When you point at a control or reach it by keyboard, one line draws from left to right in `move-answer`. Every link, button and field uses the same line.

The compass is the one thing that keeps moving by itself. Nothing else loops.

## Times and curves

They live in `tokens.json` under `dynamics`, and `/system/` plays them side by side. Pick by what is happening.

| What is happening | Time | Curve |
| --- | --- | --- |
| A control answers | `move-answer` 220ms | `ease-arrive` |
| A mark appears | `move-fade` 160ms | `ease` |
| A small panel opens | `move-frame` 320ms | `ease-frame` |
| A line draws | `move-draw` 420ms | `ease-arrive` |
| A sheet grows from its base | `move-arrive` 560ms | `ease-arrive` |
| A result lands | `move-land` 520ms | `ease-land` |
| A wait passes | `move-wait` 900ms | steady |
| A wait folds up | `move-squeeze` 1300ms | each pleat eases in and out |
| Something large arrives | `move-arrive-wide` 900ms | `ease-arrive`, or `ease-land` for a needle |

`ease-land` is the only curve with a spring in it. It is for a needle finding its mark or a result landing, once in a section.

## Rules

- Things move the way they would if they were real. A sheet stands up from its base, a needle turns on its pivot and a line draws the way you read.
- Headings and paragraphs do not fade in, slide in or type themselves out.
- Move with `transform`, `clip-path` or `opacity`. Nothing that shifts the text around it.
- Never take over scrolling.
- Never put a move between a reader and a form.

## How an arrival is built

The page always holds the finished picture. The script only sets the start of the move.

1. Put `data-arrive` on the element. If only a part of it moves, name that part, `data-arrive=".footer-study-mark"`, so the move starts when the part is in view.
2. In the component's `style.css`, inside `@media (prefers-reduced-motion: no-preference)`, write how it looks before it arrives: `.cs-dial[data-waiting] .cs-pointer { transform: rotate(0deg); }`
3. Put the transition on the element itself, with tokens.

`Base/script.js` adds `data-waiting` to things that are still below the window, and takes it off when they are seen, focused or printed. With no script, with reduced motion, or if anything goes wrong, the reader sees the finished picture.

A longer story, like the intake, has its own script. It follows the same rule: the finished drawing is in the page, and a Replay button lets people see it again. It also has to survive real reading. It never hides its words, it ends within five seconds, and when someone scrolls past it without stopping it finishes while the result is still in view.

## Check it

Watch a new move while you scroll at a normal reading speed, because that is how most people will meet it. Then look at a new move at full speed, then at a tenth of the speed. Check it with reduced motion on, with scripts off, when you scroll past it fast and when you arrive by a link into the middle of the page.
