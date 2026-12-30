# Controls

Button, link and field. Buttons and links share one answer, so everything you can press feels like one family. A field answers with the line you write on.

**Move:** The letters of a button or a link roll up one after another when you point at it or reach it by keyboard. Each letter takes 600ms and starts 26ms after the one before. An arrow slides through once with them.

**Used on:** every page

- One filled button per section. Anything else is a link.
- Write the words and the arrow as usual. `script.js` adds the roll when the page loads, to `w30-button`, `w30-link`, and a plain link in `main` or a `dialog`. Do not write the letters into the page.
- The real words stay in the page. They hold the size, and they are what people hear, copy and find. The letters that roll are hidden from screen readers.
- A control with more than one piece of text, or a link longer than 30 characters, does not roll. Its line gets heavier.
- The roll is off for reduced motion, on a touch screen and in high contrast, and on pages that do not load `30west.js`. There the line under a link gets heavier and the words of a button get an underline, at once.
- A link has a line under it at rest. Red is never the answer to a pointer.
- That line is a border that takes no room. Set `--under` to change how thick it is. Do not draw it as a shadow: on some screens Chrome draws a shadow up the sides of the link too.
- Words, labels and arrows grow with the reader's text size. When a button is too narrow for its words they take two lines, and the letters roll on both.
- An arrow leaves the way it points. A link to `#top` sends its arrow up.
- `aria-current` in the menu is a heavier line in ink under the name.
- A field is a ruled line, like a paper form. Its label is always visible above it.
- A text field you are in has no box around it. The cursor is there, and the line is about three times as thick. It grows into the field, so nothing moves.
- While you are in a field, the browser leaves room above it when it scrolls, so its label stays in view.
- Wrap a select in `w30-select`, which draws the arrow.
- An error starts with the red needle and says what to do, in ink. The line of that field is red, also while you are in it. Red is never used for words.
- A pressed button or link sets down one pixel.
- Buttons, links, selects, checkboxes and radio buttons show the ink ring to people who use a keyboard. In high contrast, text fields do too.
- Every control is at least 44px tall to a finger, even when it looks smaller.
- On paper a button keeps its ink, also when the browser leaves out backgrounds.

The markup in this folder is recorded from the website, and the styles go the other way. See [AGENTS.md](../../AGENTS.md).
