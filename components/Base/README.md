# Base

The sheet every page starts from: the page column, twelve columns, the quiet marker and the sun plane.

**Move:** An element with `data-arrive` plays its one move the first time it is seen.

**Used on:** every page

- `w30-wrap` is the page column. Add `w30-grid` for the twelve columns inside it.
- `edition` makes a section follow its own width. A section that stacks on phones needs it, or it will not stack.
- `w30-marker` is a small heading with a line to the edge. Use it for a change of subject inside a section.
- `sun-plane` is a flat color with the building's shade across it. Set `--ground` and `--shade` to the matching pair, such as `--plane-sage` and `--plane-sage-shade`.
- `data-arrive=".part"` names the part that moves. The move starts when half of that part is in view, not when the section begins. `data-share=".98"` waits for nearly all of it, for a part whose words stand at its foot. Do not ask for 1: rounding can keep it just out of reach. In a window too short for the whole part, the move starts sooner, while what moves can still be seen.
- After a reload or going back, everything in view or above it stays finished. Only what is still further down plays.
- The page always holds the finished picture. The script only sets the start of a move, on things still below the window. If it fails, nothing is hidden.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
