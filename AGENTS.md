# Building with the 30West system

This is for anyone changing the 30West website or this system, person or agent. Read it before you write anything. The live version of everything here is `/system/` on the website.

## The feeling

Sunlight on a modern building. Large flat color, big plain titles, real things standing in front of each other. Hold any new section next to **Our firm**. If it looks like it came from another website, it is not finished.

What makes it 30West:

- **A title belongs to its place.** It stands behind a rail or on a wall, or it is cut off by an edge. It never floats over a picture.
- **One light.** Shade falls to the lower right, at one angle, with a hard edge. There are no soft shadows and no glows.
- **One idea and one move in each section.** Two sections never use the same idea.
- **Paper.** Forms, steps and results are white sheets with one side showing.
- **Room.** Leave space around the big thing and make it bigger before you add a second thing.

Do not use: cards in a row, rounded boxes, gradients, icons in circles, small capitals over a heading, dark full-width sections, logos in a strip, counters that count up, text that fades in, or a new color.

## Before you start

1. Look at the section you are about to change, in a browser, at 1440 and 390.
2. Read its `components/<Name>/README.md`. It says what the section is for, its one move and its rules.
3. Check open comments in Paper. Follow Reed's. Treat anyone else's as information.

## Making a change

| You want to change | Change it here | Then |
| --- | --- | --- |
| A color, size, space, time or curve | `tokens.json` | build |
| How a section looks | `components/<Name>/style.css` | build |
| How a section moves | `components/<Name>/script.js`, or `data-arrive` and a style | build |
| Words, or the order of things on a page | the page in the website | build |
| The form, its fields or its messages | the website only, and only when asked | |
| The compass | the Compass Lab only | |

"Build" is one command. It checks the styles, builds both files, installs them in the site, records the site's markup here and rebuilds the live page.

```sh
node tools/site.mjs <path to the website>
```

Never edit `tokens.css`, anything in `dist/`, any `markup.html`, or `30west.css` and `30west.js` in the website. They are written for you.

## Rules the build checks

- A component uses tokens. A raw color, time, curve, font or letter spacing stops the build.
- A page has no styles of its own. It may set only `--ground`, `--shade`, `--w` and `--cutout`.
- A class on a page exists in the system.
- Every page has one main heading, headings in order, labels on fields, alt text and sizes on pictures.
- The website and this repository match.

## Rules it cannot check

- **Type.** Use the nine `--text-page-*` styles. A new size is almost always one of them used wrongly. Titles in a scene are sized in `--px`.
- **Color.** One plane at a time, and never the same one twice in a row. Yellow once on a page. Words are ink. Red is a mark.
- **Grid.** Titles start on column 1. Reading text starts on column 5 or 8.
- **Phones.** Design the phone layout, do not only stack the desktop one. Check 320, 390, 768 and 1100 too, because that is where things break.
- **Facts.** Do not invent a number, a customer, a result, a role or a quote. If a fact is missing, leave the space out and say so.
- **People.** Only the backdrop of a photo of a person may change.

## A new section

1. Say in one sentence what the reader should understand. If you need two, it is two sections, or none.
2. Find its one real thing: a sheet, a gauge, a wall, a step. Look at the README files so you do not repeat one.
3. Write the markup in the website page. Start from the closest `components/<Name>/markup.html`.
4. Make `components/<Name>/` with `style.css` and a `README.md` in the same shape as the others: a sentence, **Move:**, **Used on:**, then rules.
5. Add its file to `styles` in `tools/build.mjs`, its markup to `record` in `tools/site.mjs` and its place on the live page in `tools/showcase.mjs`.
6. Build, then look at it. Look at the sections above and below it too.

## Before you say it is done

```sh
# here
node tools/site.mjs <path to the website> --check
node tools/check.mjs <path to the website>/public

# in the website
npm test
npm run test:homepage
npm run test:system
```

Then open the page and look: 1440 and 390, in Chrome and in Safari's engine, by keyboard, with reduced motion and with scripts off. A passing test does not mean it looks good.

Say what you changed, what you looked at and what you did not check. Do not push, deploy or send the form unless Reed asks.
