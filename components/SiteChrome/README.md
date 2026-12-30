# Site chrome

The bar with the menu at the top, and the wordmark at the foot of the page.

**Move:** The page is a sheet of paper lying on the menu. It slides down to show the names, and back up over them. At the foot, the needle in the big wordmark starts at north and swings 30 degrees west, once. That is the name.

**Used on:** the menu and the big wordmark on the homepage: `header.html`, `footer.html`. The other pages have the two quiet ones below.

- There is one Menu button at every size. From 741px up it is a word and three lines, with Contact us beside it. On phones it is two lines, and Contact us is the last row of the menu, on ink. The lines cross when the menu is open.
- Contact us is in the markup twice, and only one shows. In the bar it stands outside the menu.
- The menu stays in the page and pushes it down, so it never covers the compass and the page never scrolls sideways.
- The names are large and plain, and each stands on its own line, on the columns of the page. Do not add icons, notes or pictures. If you add a name, check it at 741px: the longest one has only just enough room.
- Escape, a click outside, a name, or the keyboard leaving the bar closes the menu. Escape puts the keyboard back on the button.
- The layout changes at once and only the picture of the page slides, so a link always lands in the right place. The keyboard, a link and reduced motion get no slide.
- With scripts off there is no button, and all the names show. `menu-pending` in the page's head holds the closed bar until the script is ready, so an open menu never flashes.
- In the menu, the line marks the section you jumped to. It goes when you leave that section.
- The menu's script is in the website's `homepage.js`. `header.js` here is a copy for `preview.html`.
- The footer wordmark is wider than the page column on purpose. Nothing else is.
- The keyboard ring around each wordmark is whole. Its space above comes from outside the link, because the edge of the window or the footer would cut the ring off.
- The photo credits open in a dialog. In high contrast it has an edge, and with large text its button goes under the title.
- Never redraw the needle or retype the wordmark. The footer uses the paths from `assets/Logos`.
- The quiet pages use `route-mast` instead: the wordmark, a rule and at most one link. They end with `route-foot`: the small wordmark and one way to reach us.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
