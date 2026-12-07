# Drawing layer

Everything in 2D is the survey sheet laid beside the instrument. It is drawn, not decorated, and each part comes from a part of the compass.

| From the compass | In the drawing layer | Component |
| --- | --- | --- |
| The bezel's degree ring | A rule with minor ticks and a major every fifth | Scale |
| The needle: red-orange north, bone south | The only pointer and the only red-orange | the needle glyph, on Course, Track and errors |
| The 30° W arc drawn over the object | Routes plotted from origin toward a goal | Course |
| The dial: matte black, bone lettering, lume ticks | The black band where the reader acts; lume for what is live | ConversationBand, `signal` |
| The engraved lettering | Condensed uppercase display type, mono for annotation | type styles |
| The case, standing on the table | A structure drawn on its ground line | Footings |
| The case: one machined edge | One hairline frame, closed by a title block | Plate |

## The parts

- **Scale** opens a section and heads a column. It is how the system draws a line that matters.
- **Course** plots a sequence toward a goal: solid legs are known and their length is effort; a dashed leg is discovery first; the route may stop short of the goal.
- **Footings** draws what a business stands on: solid footings stand today, dashed ones are still to build.
- **Plate** frames a document in one hairline and closes it with a title block: who it is for, when, which sheet.
- **Track** says where something stands: a scale with a stage at each major tick and the needle over the current one.
- **Readout** states qualities in words, each with the note it rests on. The Gauge shows effort in three bars.
- **Register** sets parallel things side by side under one measure.

## Rules for drawing

1. **Measure something.** A tick, a length or a position on a drawing means what the key says it means. Do not add degrees, coordinates or scales as texture.
2. **Two line weights.** `stroke-hair` (1px) for rules and frames, `stroke-mark` (1.5px) for the thing being shown. Nothing heavier except the done run of a Track.
3. **Dashed means not yet.** A dashed leg depends on what is found; a dashed footing is still to build. Never dash a line for style.
4. **Flat.** No shadow, tilt, blur, gradient or rounded card anywhere in 2D. Corners are `radius-md` on controls and square on Plates.
5. **One needle per drawing.** It marks the single most important point: the goal, the current stage, the thing to fix.
6. **Text carries it too.** Every Course and Track has the same content in words beside it and in its accessible name.

## What this replaces from the current site

- The tilted white report card with a drop shadow becomes a Plate holding a Course and a ledger.
- Callouts with a colored bar down the left side (the form error, the receipt, the sample banner) become a needle-marked message or a Plate.
- Icons above each step become a Register: a Scale and an index.
- Plain eyebrow section headers become a Scale, an index and an eyebrow.
