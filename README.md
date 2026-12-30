# 30West design system

30West helps business owners cut repeat work and decide where to spend the savings. This system is how the website looks and moves: sunlit buildings, flat color, big plain type and paper that casts a real shadow.

It starts from one picture, the stairway in Our firm. Light comes from the upper left. Things stand in front of each other. Titles are part of the building.

**See it live:** run the website and open `/system/`. Every color, type style, control and section there is the real one.

## What is where

| You want | Look here |
| --- | --- |
| Colors, type, spacing, times and curves | [tokens.json](tokens.json). It builds `tokens.css`. Nothing else holds a value. |
| A section: its styles, script, markup and rules | `components/<Name>/` |
| What the website loads | `dist/30west.css` and `dist/30west.js`, built from the components |
| How to build or change something | [AGENTS.md](AGENTS.md), for people and for coding agents |
| How things move | [5-motion.md](5-motion.md) |
| Photographs and layers | [assets/Photography/STYLE.md](assets/Photography/STYLE.md) |
| The compass | [1-3d-system.md](1-3d-system.md) |
| Accessibility rules | [4-accessibility-and-changes.md](4-accessibility-and-changes.md) |
| The earlier design, and the drawings kept from it | [6-earlier-design.md](6-earlier-design.md) |

## The parts of the website

| Part | What it does |
| --- | --- |
| [Base](components/Base/README.md) | The page column, the twelve columns and the flat color with a shadow across it |
| [Controls](components/Controls/README.md) | Button, link and field. Letters roll when you point at a button or link |
| [Site chrome](components/SiteChrome/README.md) | The menu and the big wordmark at the foot |
| [Compass](components/Compass/README.md) | The opening |
| [Scene](components/Scene/README.md) | A photograph in layers with a title between them |
| [Our firm](components/Firm/README.md) | The stairway, and one sentence cut from a sunlit wall |
| [It shouldn’t all rest on you](components/Rest/README.md) | A beam on one thin column, then on three more |
| [How we help](components/Principles/README.md) | Three walls, with one principle written on each |
| [The example](components/Intake/README.md) | From up to 48 hours to 5 minutes, drawn to scale |
| [What to expect](components/Method/README.md) | Three white steps |
| [Cash pressure](components/SurveyChart/README.md) | One gauge and a question |
| [Our team](components/Office/README.md) | Three people, each standing in a blue opening |
| [Our partners](components/Partners/README.md) | Mach AI, its founders and one photo that runs off the page |
| [Free review](components/Invite/README.md) | A folded sheet that offers a free website review |
| [Contact](components/ConversationBand/README.md) | A sheet of paper standing in front of the city |
| [Review and credits](components/Review/README.md) | The quiet pages |
| [Sample report](components/Report/README.md) | What a customer receives |

## Color

The ground of the page is paper. Between the photographs, one large plane at a time takes its color from a building: **sage**, **concrete**, **sand**, **yellow** or **sky**. Each has a darker shade for the shadow that falls on it, always at the same angle.

- Words are ink. White words are for large titles on sky or inside a photograph.
- Yellow is one section on a page at most.
- Red belongs to the needle. It marks things. It is never a word and never a background.
- Pale green is a small finished mark. Dark green is for step numbers.
- No section is black.

The order on the homepage is white, sage stairway, white, sky, paper and three walls, sand, concrete, yellow, white, white, sand, city and sage, white. Two colored sections in a row never share a ground.

## Type

Nine styles, all `--text-page-*`, in IBM Plex Sans and IBM Plex Mono. The large ones are semibold and set tight. The headline in the opening stays in DIN Condensed, because it is lettered like the compass.

A title inside a picture is sized with the picture, in `--px`, so it keeps its place against the wall or the rail. A title on a flat plane uses `--fluid-scene`.

## Layout

Twelve columns in a page column of 1180px. Titles start on the first column. Reading text starts on the fifth or the eighth. Photographs, planes and the footer wordmark run to the edges of the window.

## Name and logo

- **30West** is one word, with the numeral.
- The logo is 30\WEST. Its slash is a compass needle leaning 30° west. Use the artwork in [assets/Logos](assets/Logos/README.md). Never retype it or redraw the needle.

## Words

Write the way you would talk to an owner across a table. Say "we" and "you". Say what happens next. A button says what it does.

Every number needs a source. Never invent a customer, a result or a person, and never promise a saving.

## Two repositories

The [website](https://github.com/rg-tx/30west-website) owns its pages, its words, its form and its server. This repository owns how they look and move. One command keeps the two the same, and the same command with `--check` fails when they differ:

```sh
node tools/site.mjs ../30west-website
node tools/site.mjs ../30west-website --check
```

[Paper](https://app.paper.design/file/01MAG1ZXK9Z5SM3Z1J79AVBCRK) shows the same pages as drawings. The website is right when they disagree.
