// The example. When it scrolls into view the sheet of 48 hours is laid out, then folds
// up, pleat over pleat, until its foot is 5 minutes wide and "5 minutes" lands. Once.
// The page already holds the finished picture and every word of it. This only sets the
// start of the move, on a sheet still below the window, and every way out ends at settle().
(() => {
  const wall = document.querySelector('[data-intake-story]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!wall || still.matches || !('IntersectionObserver' in window)) return;
  const find = selector => wall.querySelector(selector);
  const sheet = find('.intake-sheet'), paper = find('.sheet-fold'), needle = find('.intake-needle');
  const white = find('.fold-white'), shade = find('.fold-shade'), pleats = find('.fold-pleats');
  const band = find('.intake-was'), before = find('.intake-was dd'), result = find('.intake-now');
  if (![sheet, paper, needle, white, shade, pleats, band, before, result].every(Boolean)) return;
  const tokens = getComputedStyle(document.documentElement);
  const ms = name => parseFloat(tokens.getPropertyValue(name)) || 0;
  let run = 0;

  const drag = p => { p = Math.min(1, Math.max(0, p)); return p * p * p * (p * (p * 6 - 15) + 10); };
  const shape = points => `polygon(${points.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(',')})`;
  const HOURS = 48;
  // How far the flat sheet hangs below its band. It stops short of the words beside
  // the result, and the pull of the fold draws it down to its foot.
  const HANG = .42;

  // The sheet with `laid` of its width laid out (0 to 1) and `folded` of the fold done,
  // from flat (0) to the shape in style.css (1). The last hour turns first and the fold
  // runs back to the first. A pleat turned away from us looks narrower, and its crease
  // stands further back. Red marks the loose edge.
  function draw(laid, folded) {
    const w = paper.clientWidth, h = paper.clientHeight, hour = w / HOURS;
    const sx = shade.offsetWidth - w, sy = shade.offsetHeight - h, end = needle.offsetWidth / w;
    const low = h * (HANG + (1 - HANG) * drag((folded - .4) / .6));
    const foot = [[0, low]];
    for (let i = 0; i < HOURS; i++) {
      const open = 1 - drag(2 * folded - (HOURS - 1 - i) / (HOURS - 1)) * (1 - end);
      foot.push([foot[i][0] + hour * open, low - (i % 2 ? hour * open * .6 * Math.sqrt(1 - open * open) : 0)]);
    }
    const edge = [...foot].reverse(), dark = [];
    for (let i = 1; i < HOURS; i += 2) dark.push([i * hour, 0], [(i + 1) * hour, 0], foot[i + 1], foot[i], [i * hour, 0]);
    white.style.clipPath = shape([[0, 0], [w, 0], ...edge]);
    shade.style.clipPath = shape([[0, 0], [w, 0], [w + sx, sy], ...edge.map(([x, y]) => [x + sx, y + sy]), [0, low]]);
    pleats.style.clipPath = shape(dark);
    // Laid out flat, its stripes match the band above. Turning the pleats shades them.
    pleats.style.opacity = .39 + .31 * drag(folded);
    const reach = laid * (w + sx);
    sheet.style.clipPath = laid < 1 ? `inset(-2px ${(w - reach).toFixed(2)}px ${-sy}px 0)` : '';
    needle.style.transform = `translate(${(Math.min(reach, foot[HOURS][0]) - needle.offsetWidth).toFixed(2)}px, ${(low - h).toFixed(2)}px) scaleY(.2)`;
  }
  // Everything in its place. The style sheet lets the red line run down to the number.
  function settle() {
    run++;
    removeEventListener('scroll', passing);
    wall.removeAttribute('data-waiting');
    wall.removeAttribute('data-moving');
    for (const part of [sheet, white, shade, pleats, needle]) part.removeAttribute('style');
  }
  // Someone reading on without stopping gets the result at once, just before the 48 hours
  // leaves the window. Speed is no sign of it: a scroll gliding to rest here still moves.
  const passed = () => before.getBoundingClientRect().top < innerHeight * .12;
  function passing() { if (passed()) settle(); }

  const clock = (length, step = () => {}) => new Promise(done => {
    const id = run, start = performance.now();
    requestAnimationFrame(function tick(now) {
      if (id !== run) return;
      const part = Math.min(1, Math.max(0, (now - start) / length));
      step(part);
      if (part < 1) requestAnimationFrame(tick); else done();
    });
  });
  // The tall margin counts "above the window" as seen, so a jump past it is noticed.
  const seen = (part, share) => new Promise(done => {
    const watch = new IntersectionObserver(([{ intersectionRatio }]) => {
      if (intersectionRatio < share - .01) return;
      watch.disconnect();
      done();
    }, { rootMargin: '1000000px 0px 0px 0px', threshold: share });
    watch.observe(part);
  });
  async function play() {
    wall.setAttribute('data-waiting', '');
    await seen(band, .5);
    if (!wall.hasAttribute('data-waiting')) return;
    if (passed()) return settle();
    addEventListener('scroll', passing, { passive: true });
    draw(0, 0);
    wall.setAttribute('data-moving', 'lay');
    wall.removeAttribute('data-waiting');
    await clock(ms('--move-wait') * 1.4, part => draw(part, 0));
    await clock(ms('--move-beat') * 1.5);
    // The fold waits until its foot and the number can be seen.
    const id = run;
    await seen(result, .7);
    if (id !== run) return;
    wall.setAttribute('data-moving', 'fold');
    await clock(ms('--move-squeeze'), part => {
      draw(1, part);
      if (part > .85) wall.setAttribute('data-moving', 'land');
    });
    settle();
  }
  const start = () => { if (wall.getBoundingClientRect().top >= innerHeight) play().catch(settle); };

  addEventListener('beforeprint', settle);
  still.addEventListener('change', settle);
  // Phone toolbars change only the height. A new width would need the sheet drawn again.
  let width = wall.clientWidth;
  addEventListener('resize', () => { if (width !== (width = wall.clientWidth) && wall.hasAttribute('data-moving')) settle(); });
  // Coming back to the page, the browser returns the reader to where they were. Leave the
  // finished picture alone until then, and only set the start if it is still to come.
  const back = performance.getEntriesByType?.('navigation')[0]?.type;
  if (!back || back === 'navigate') start();
  else addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(start)), { once: true });
})();
// What opens lies under the picture, often below the window. Bring it into view, and
// keep the link that opened it.
(() => {
  const more = document.querySelector('.intake-more'), link = more?.querySelector('summary');
  link?.addEventListener('click', () => requestAnimationFrame(() => {
    if (!more.open) return;
    const below = more.querySelector('.intake-changed').getBoundingClientRect().bottom - innerHeight;
    const above = link.getBoundingClientRect().top - 24;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (below > 0 && above > 0) scrollBy({ top: Math.min(below, above), behavior });
  }));
})();
