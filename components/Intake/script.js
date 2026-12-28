// Plays the intake story once when it scrolls into view, then on Replay.
// The page already holds the finished picture, so every way out of this script
// (reduced motion, printing, a fast scroll, an error) ends at settle().
(() => {
  const wall = document.querySelector('[data-intake-story]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!wall || !('IntersectionObserver' in window)) return;
  const find = selector => wall.querySelector(selector);
  const plane = find('.intake-plane'), field = find('.intake-field');
  const frame = find('.intake-frame'), pull = find('.intake-pull'), replay = find('.replay');
  const parts = [...wall.querySelectorAll('[data-at]')];
  const tokens = getComputedStyle(document.documentElement);
  const ms = name => parseFloat(tokens.getPropertyValue(name)) || 0;
  const beat = ms('--move-beat');

  // The wait it used to have is on the wall from the start: the words and the
  // number are never hidden. Each beat follows the one before it. The ones marked
  // "seen" also wait for that part of the picture to be on screen: see untilSeen().
  const beats = [
    // Before: the long wait.
    { wait: 100, seen: '.intake-track', on: 'was' },
    // The agent does the paperwork.
    { wait: ms('--move-wait') - 140, seen: '.intake-read', on: 'paper' },
    { wait: 120, frame: 'point' },
    { wait: 40, frame: 'open', on: 'agent' },
    { wait: beat, on: 'read' },
    { wait: beat, on: 'check' },
    { wait: beat, on: 'write' },
    { wait: beat, seen: '.intake-order', on: 'order' },
    { wait: 260, frame: 'off' },
    // After: the same bar, squeezed to what it takes now.
    { wait: 100, seen: '.intake-now', hold: true, frame: 'whole' },
    { wait: 160, frame: 'squeeze', on: 'gone' },
    { wait: ms('--move-squeeze') - 320, on: 'now' },
    { wait: 200, frame: 'off' },
    { wait: 500 },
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
    frame.style.opacity = 0;
    removeEventListener('scroll', passing);
  }
  // `instant` puts everything in place at once, for a reader who never saw the story start.
  function settle(instant) {
    run++;
    if (instant === true) wall.classList.add('arming');
    clear();
    wall.removeAttribute('data-armed');
    for (const part of parts) part.classList.add('on');
    replay.hidden = still.matches;
    if (instant === true) { void wall.offsetWidth; wall.classList.remove('arming'); }
  }
  function arm() {
    wall.classList.add('arming');
    wall.setAttribute('data-armed', '');
    for (const part of parts) part.classList.remove('on', 'due');
    frame.style.opacity = 0;
    void wall.offsetWidth;
    wall.classList.remove('arming');
  }
  function outline(state) {
    if (state === 'off') { frame.style.opacity = 0; return; }
    const box = state === 'whole' || state === 'squeeze' ? bar(state) : steps(state);
    frame.classList.toggle('squeeze', state === 'squeeze');
    if (state === 'point' || state === 'whole') frame.style.transition = 'none';
    for (const [side, value] of Object.entries(box)) frame.style[side] = value + 'px';
    void frame.offsetWidth;
    frame.style.removeProperty('transition');
    frame.style.opacity = 1;
    frame.dataset.state = state;
    if (state === 'whole') find('.intake-gone').classList.add('due');
  }
  // Around the three steps, from a corner to the full width.
  function steps(state) {
    const from = find('.intake-read'), to = find('.intake-write'), { offsetLeft: x, offsetTop: y } = from.offsetParent;
    const pad = from.offsetWidth * .1;
    return { left: x + from.offsetLeft - pad, top: y + from.offsetTop - pad,
      width: state === 'point' ? pad : to.offsetLeft + to.offsetWidth - from.offsetLeft + 2 * pad,
      height: state === 'point' ? pad : from.offsetHeight + 2 * pad };
  }
  // Beside the result: as wide as 48 hours, then as wide as 5 minutes.
  function bar(state) {
    const gone = find('.intake-gone');
    return { left: gone.offsetLeft, top: gone.offsetTop, height: gone.offsetHeight,
      width: state === 'whole' ? gone.offsetWidth : find('.intake-sliver').offsetWidth };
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
      if (!hold && (top < innerHeight * .15 || (replayed && top < innerHeight))) patience -= 100;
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
    if (holding ? bottom(find('.intake-now')) < innerHeight * .6 : (moving && top < innerHeight * .12) || top < innerHeight * -.35) settle();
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
      if (step.frame) outline(step.frame);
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
    if (find('.intake-was').getBoundingClientRect().top < 0) wall.scrollIntoView({ behavior: 'instant' });
    play(false);
  });
  wall.addEventListener('focusin', () => { if (wall.hasAttribute('data-waiting')) settle(); });
  addEventListener('beforeprint', settle);
  // Phone toolbars change only the height. The frame moves with the sheets when the width changes.
  let width = wall.clientWidth;
  addEventListener('resize', () => {
    if (width === (width = wall.clientWidth)) return;
    if (pull.style.opacity === '1') return settle();
    if (frame.style.opacity !== '1') return;
    const { state } = frame.dataset;
    if (state === 'open') outline('point');
    // Mid-move there is nothing to line up with.
    if (state === 'squeeze') settle(); else outline(state);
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
