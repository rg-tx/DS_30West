// Plays the intake story once when it scrolls into view, then on Replay.
// The page already holds the finished picture, so every way out of this script
// (reduced motion, printing, a fast scroll, an error) ends at settle().
(() => {
  const wall = document.querySelector('[data-intake-story]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!wall || !('IntersectionObserver' in window)) return;
  const find = selector => wall.querySelector(selector);
  const plane = find('.intake-plane'), field = find('.intake-field');
  const pull = find('.intake-pull'), replay = find('.replay');
  const paper = find('.sheet-fold'), sliver = find('.intake-sliver');
  const white = find('.fold-white'), shade = find('.fold-shade'), pleats = find('.fold-pleats'), work = find('.fold-work');
  const parts = [...wall.querySelectorAll('[data-at]')];
  const tokens = getComputedStyle(document.documentElement);
  const ms = name => parseFloat(tokens.getPropertyValue(name)) || 0;
  const beat = ms('--move-beat');

  // The wait it used to have is on the wall from the start: the words and the
  // number are never hidden. Each beat follows the one before it. The ones marked
  // "seen" also wait for that part of the picture to be on screen: see untilSeen().
  const beats = [
    // Before: 48 hours is laid out, with the job at one end and its paperwork at the other.
    { wait: 430, seen: '.intake-band', on: 'was' },
    { wait: ms('--move-wait') * .6, on: 'box' },
    { wait: ms('--move-wait') * .35, on: 'page' },
    // Now one person has both of them, and does three things.
    { wait: beat, seen: '.job-both', on: 'job' },
    { wait: beat, on: 'both' },
    { wait: 1.5 * beat, on: 'tick-1' },
    { wait: .7 * beat, on: 'tick-2' },
    { wait: .7 * beat, on: 'tick-3' },
    { wait: .7 * beat, on: 'ready' },
    // So the 48 hours folds up, and what is left is 5 minutes wide.
    { wait: beat, seen: '.intake-now', hold: true, fold: true },
    { wait: ms('--move-squeeze') - 200, on: 'now' },
    { wait: 600 },
  ];
  let run = 0;

  const clock = (length, step = () => {}) => new Promise(done => {
    const id = run, start = performance.now();
    requestAnimationFrame(function tick(now) {
      if (id !== run) return done(false);
      const part = Math.min(1, Math.max(0, (now - start) / length));
      step(part);
      if (part < 1) requestAnimationFrame(tick); else done(true);
    });
  });
  const drag = p => p * p * p * (p * (p * 6 - 15) + 10);

  function opened() {
    plane.style.removeProperty('transform');
    pull.style.opacity = 0;
    wall.removeAttribute('data-waiting');
  }
  function clear() {
    opened();
    unfold();
    removeEventListener('scroll', passing);
  }
  // `instant` puts everything in place at once, for a reader who never saw the story start.
  function settle(instant) {
    run++;
    if (instant === true) wall.classList.add('arming');
    clear();
    wall.removeAttribute('data-armed');
    for (const part of parts) part.classList.add('on');
    wall.removeAttribute('data-first');
    replay.hidden = still.matches;
    if (instant === true) { void wall.offsetWidth; wall.classList.remove('arming'); }
  }
  function arm() {
    wall.classList.add('arming');
    wall.setAttribute('data-armed', '');
    for (const part of parts) part.classList.remove('on');
    fold(0);
    void wall.offsetWidth;
    wall.classList.remove('arming');
  }
  // The sheet when the fold is p of the way done, from flat (0) to the shape in
  // style.css (1). The last hour turns first and the fold runs back to the first.
  // A pleat turned away from us looks narrower, and its crease stands further back.
  const HOURS = 48;
  function fold(p) {
    const w = paper.clientWidth, h = paper.clientHeight, hour = w / HOURS;
    const styles = getComputedStyle(sliver), end = sliver.offsetWidth / w;
    const [sx, sy] = [-parseFloat(getComputedStyle(shade).right), -parseFloat(getComputedStyle(shade).bottom)];
    const worked = +styles.getPropertyValue('--worked');
    const foot = [[0, h]];
    for (let i = 0; i < HOURS; i++) {
      const turned = drag(Math.min(1, Math.max(0, 2 * p - (HOURS - 1 - i) / (HOURS - 1))));
      const open = 1 - turned * (1 - end);
      foot.push([foot[i][0] + hour * open, h - (i % 2 ? hour * open * .6 * Math.sqrt(1 - open * open) : 0)]);
    }
    const shape = points => `polygon(${points.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(',')})`;
    const edge = [...foot].reverse();
    const pleat = i => [[i * hour, 0], [(i + 1) * hour, 0], foot[i + 1], foot[i]];
    const dark = [];
    for (let i = 1; i < HOURS; i += 2) dark.push(...pleat(i), [i * hour, 0]);
    white.style.clipPath = shape([[0, 0], [w, 0], ...edge]);
    shade.style.clipPath = shape([[0, 0], [w, 0], [w + sx, sy], ...edge.map(([x, y]) => [x + sx, y + sy]), [0, h]]);
    pleats.style.clipPath = shape(dark);
    // Laid out flat it is nearly blank. Turning the pleats gives them a shaded side.
    pleats.style.opacity = .25 + .45 * drag(p);
    work.style.clipPath = shape(pleat(worked));
    // Red marks what is moving: the loose edge. It comes to rest as the 5 minutes, then runs down to the number.
    if (p === 1) sliver.style.transition = 'transform var(--move-draw) var(--ease-arrive)';
    sliver.style.transform = `translateX(${(foot[HOURS][0] - sliver.offsetWidth).toFixed(2)}px) scaleY(${p < 1 ? .2 : 1})`;
  }
  function unfold() {
    for (const part of [white, shade, pleats, work]) { part.style.removeProperty('clip-path'); part.style.removeProperty('opacity'); }
    sliver.style.removeProperty('transform');
    sliver.style.removeProperty('transition');
    wall.removeAttribute('data-folding');
  }
  // Position comes from layout, because a waiting sheet is scaled to nothing.
  function bottom(node) {
    let y = node.offsetHeight;
    for (let at = node; at !== wall; at = at.offsetParent) y += at.offsetTop;
    return wall.getBoundingClientRect().top + y;
  }
  // Hold while the reader is above the picture. Once its top has reached the
  // top of the window, a short window waits a moment for the scroll, then goes on.
  // The result alone waits until it can be seen.
  async function untilSeen(selector, replayed, hold) {
    const target = selector && find(selector);
    let patience = 600;
    holding = hold;
    for (;;) {
      const { top } = wall.getBoundingClientRect();
      const edge = target && bottom(target) - (hold ? target.offsetHeight * .3 : 24);
      if (top < innerHeight && (!target || edge <= innerHeight)) return true;
      if ((!hold || replayed) && (top < innerHeight * .15 || (replayed && top < innerHeight))) patience -= 100;
      if (patience <= 0) return true;
      if (!await clock(100)) return false;
    }
  }
  // Someone reading on without stopping still gets the point. As the picture reaches
  // the top of the window the rest lands together, with 48 hours and 5 minutes in view.
  // On a short window the result is still below: it waits, and plays as it comes up.
  let lastTop, lastTime, holding;
  function passing() {
    const { top } = wall.getBoundingClientRect(), now = performance.now();
    const speed = (lastTop - top) / (now - lastTime);
    const moving = now - lastTime < 200 && speed > .12;
    lastTop = top; lastTime = now;
    const result = bottom(find('.intake-now'));
    // A mouse wheel moves in steps, too far apart to measure a speed. So the 48 hours
    // about to leave the window is also a sign: the 5 minutes must land before the next step.
    const leaving = find('.intake-was dd').getBoundingClientRect().top < innerHeight * .18 && result <= innerHeight;
    if (holding ? result < innerHeight * .6 : (moving && top < innerHeight * .12) || leaving || top < innerHeight * -.35) settle();
  }
  // The ground is dragged open behind the words while the first beat begins.
  async function open() {
    const width = wall.clientWidth, height = wall.clientHeight;
    pull.querySelector('svg').style.display = matchMedia('(pointer: fine)').matches ? '' : 'none';
    plane.style.transformOrigin = '0 0';
    plane.style.transform = 'scale(.001)';
    wall.removeAttribute('data-waiting');
    pull.style.opacity = 1;
    const finished = await clock(ms('--move-open'), part => {
      const p = drag(part);
      plane.style.transform = `scale(${Math.max(p, .001)})`;
      pull.style.width = width * p + 'px';
      pull.style.height = height * p + 'px';
    });
    if (finished) opened();
  }
  async function play(first) {
    run++;
    clear();
    arm();
    holding = false;
    if (first) {
      open();
      lastTop = wall.getBoundingClientRect().top; lastTime = performance.now();
      addEventListener('scroll', passing, { passive: true });
    }
    for (const step of beats) {
      if (!await clock(step.wait)) return;
      if (!await untilSeen(step.seen, !first, step.hold)) return;
      if (wall.getBoundingClientRect().bottom <= 0) break;
      if (step.fold) { wall.setAttribute('data-folding', ''); clock(ms('--move-squeeze'), fold); }
      if (step.on) for (const part of parts) if (part.dataset.at === step.on) part.classList.add('on');
    }
    settle();
  }

  let watching, hesitating, loaded = document.readyState === 'complete' ? 0 : undefined;
  addEventListener('load', () => { loaded = performance.now(); });
  function ready() {
    replay.hidden = still.matches;
    if (still.matches || wall.getBoundingClientRect().bottom <= 0) return settle();
    arm();
    wall.setAttribute('data-waiting', '');
    wall.setAttribute('data-first', '');
    const rest = () => settle(true);
    const go = then => {
      watching.disconnect();
      clearTimeout(hesitating);
      if (wall.hasAttribute('data-waiting')) then();
    };
    // Landing below its top, by a link, shows the finished picture.
    const landed = () => performance.now() - (loaded ?? Infinity) < 500 || loaded === undefined;
    const begin = () => landed() && wall.getBoundingClientRect().top < -40 ? rest() : play(true);
    // The tall margin counts "above the window" as reached, so a jump past the
    // story leaves the finished picture instead of a hidden one.
    watching = new IntersectionObserver(([{ boundingClientRect: at, isIntersecting }]) => {
      clearTimeout(hesitating);
      if (!isIntersecting) return;
      if (at.bottom <= 0) return go(rest);
      if (innerHeight - at.top >= Math.min(200, at.height)) return go(begin);
      // Someone stopped with just a strip of it showing: open it anyway.
      hesitating = setTimeout(go, 700, begin);
    }, { rootMargin: '1000000px 0px 0px 0px', threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    watching.observe(wall);
  }
  replay.addEventListener('click', () => {
    // In a short window the story starts above the button that replays it.
    // Go back to it, but keep the result in view as well when both fit.
    const start = find('.intake-was').getBoundingClientRect().top, end = bottom(find('.intake-now')) + 12;
    if (start < 0) scrollBy({ top: end - start <= innerHeight ? end - innerHeight : wall.getBoundingClientRect().top, behavior: 'instant' });
    play(false);
  });
  wall.addEventListener('focusin', () => { if (wall.hasAttribute('data-waiting')) settle(); });
  addEventListener('beforeprint', settle);
  // Phone toolbars change only the height. A new width needs the sheet drawn again.
  let width = wall.clientWidth;
  addEventListener('resize', () => {
    if (width === (width = wall.clientWidth)) return;
    if (pull.style.opacity === '1' || wall.hasAttribute('data-folding')) return settle();
    if (wall.hasAttribute('data-armed')) fold(0);
  });
  still.addEventListener('change', settle);
  // Coming back to the page, the browser returns the reader to where they were. Leave the
  // finished picture alone until then, and only set up the story if it is still to come.
  function returned() {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (wall.getBoundingClientRect().top < innerHeight) settle(true); else ready();
    }));
  }
  const back = performance.getEntriesByType?.('navigation')[0]?.type;
  try {
    if (!back || back === 'navigate') ready();
    else if (document.readyState === 'complete') returned();
    else addEventListener('load', returned, { once: true });
  } catch (error) { settle(); throw error; }
})();
