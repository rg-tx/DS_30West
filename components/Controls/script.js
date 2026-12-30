// The letter roll. Point at a button or a link, or reach it by keyboard, and its letters roll
// up one after another. The words stay in the page as they were written: they hold the size,
// and they are what people hear, copy and find. This lays a second set of letters over them,
// drawn by style.css and seen only while they roll. Without it, style.css gives a plain answer.
(() => {
  const controls = '.w30-button, .w30-link, main a:not([class]), dialog a:not([class])';
  const longest = 30; // Longer words would still be rolling after the reader has moved on.
  const rolls = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const added = [];

  function part(name) {
    const span = document.createElement('span');
    if (name) span.className = name;
    return span;
  }

  // One run of words, in the control or in a part of it. Anything more gets the plain answer.
  function wordsOf(control) {
    const found = [], walk = document.createTreeWalker(control, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const { data, parentElement } = walk.currentNode;
      if (data.trim() && !parentElement.closest('svg, [aria-hidden="true"]')) found.push(walk.currentNode);
    }
    return found.length === 1 && found[0].data.trim().length <= longest ? found[0] : null;
  }

  function add(control) {
    const node = !control.querySelector('.w30-letters') && wordsOf(control);
    if (!node) return;
    const text = node.data, label = part('w30-label'), letters = part('w30-letters');
    const cells = [...text.matchAll(/\S/gu)].map(({ 0: letter, index }, i) => {
      const cell = part();
      cell.dataset.letter = letter;
      cell.style.setProperty('--i', i);
      return { cell, from: index, to: index + letter.length };
    });
    letters.setAttribute('aria-hidden', 'true');
    letters.append(...cells.map(({ cell }) => cell));
    control.style.setProperty('--letters', cells.length - 1);
    node.replaceWith(label);
    label.append(node);
    label.before(letters); // After the words, it would come between a link and the full stop that follows it.

    const icon = control.querySelector('svg');
    if (icon) {
      const arrow = document.createElementNS(icon.namespaceURI, 'g');
      arrow.setAttribute('class', 'w30-arrow');
      arrow.append(...icon.childNodes);
      icon.append(arrow, arrow.cloneNode(true));
    }

    // Put each letter exactly on the real one, whatever the size and wherever a line breaks.
    // Safari rounds the place of a single letter, so there the line up to it is measured instead.
    function place() {
      const range = document.createRange(), box = element => element.getBoundingClientRect();
      range.selectNodeContents(node);
      const lines = [...range.getClientRects()];
      if (!lines.length) return;
      let line, first;
      const spots = cells.map(({ from, to }) => {
        range.setStart(node, from);
        range.setEnd(node, to);
        // Lines set close together overlap, so a letter belongs to the line whose middle it starts above.
        const { left, top } = box(range), here = lines.find(({ bottom, height }) => top < bottom - height / 2) ?? lines[0];
        if (here !== line) [line, first] = [here, from];
        const ruler = part();
        ruler.textContent = text.slice(first, to).replace(/\s+/g, ' ');
        return { left, line, ruler };
      });
      letters.append(...spots.map(({ ruler }) => ruler));
      const start = box(letters);
      const lefts = spots.map(({ left, line, ruler }, i) => {
        const measured = line.left + box(ruler).width - box(cells[i].cell).width;
        return Math.abs(left - measured) < .05 ? left : measured;
      });
      spots.forEach(({ line, ruler }, i) => {
        ruler.remove();
        Object.assign(cells[i].cell.style, { left: lefts[i] - start.left + 'px', top: line.top - start.top + 'px' });
      });
      letters.style.lineHeight = line.height + 'px';
      letters.style.setProperty('--drop', Math.ceil(line.height) + 'px');
    }
    // Safari would finish a move that has begun, and keep the words hidden until it ends.
    function show(on) {
      control.toggleAttribute('data-roll', on);
      if (!on) for (const move of label.getAnimations()) move.cancel();
    }
    function answer() {
      if (label.contains(node) && node.data === text) return place();
      // A browser that translates the page changes the words. The letters no longer match them.
      added.splice(added.indexOf(roll), 1);
      show(false);
      control.removeEventListener('pointerenter', answer);
      control.removeEventListener('focus', answer);
    }
    const roll = { place, show };
    control.addEventListener('pointerenter', answer);
    control.addEventListener('focus', answer);
    added.push(roll);
  }

  function update() { for (const { show } of added) show(rolls.matches); }
  document.querySelectorAll(controls).forEach(add);
  update();
  rolls.addEventListener('change', update);
  // One control in each frame, so the page never waits for this.
  document.fonts.ready.then(async () => {
    for (const { place } of [...added]) {
      place();
      await new Promise(requestAnimationFrame);
    }
  });
})();
