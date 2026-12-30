// Sunlight on the built words. The edge of the light climbs across the letters as they
// rise up the screen, quickly at first and then slower. The page holds the finished picture:
// this script only moves the light while the words are on screen.
(() => {
  const words = document.querySelector('.built-words');
  if (!words || !('ResizeObserver' in window)) return;
  // How far the picture moves, in the em of the letters. It starts SHADE below its drawn
  // place, with every letter in shade, and ends SUN above it. The copies behind it
  // in the stylesheet cover exactly this much, so change them together.
  const SHADE = 1.37, SUN = .36;
  let top, height, light = null;

  function measure() {
    const rect = words.getBoundingClientRect();
    top = rect.top + scrollY;
    height = rect.height;
  }

  function release() {
    if (light === null) return;
    light = null;
    words.classList.remove('is-moving');
    words.style.removeProperty('--light');
  }

  function place() {
    // 1 as the words come in at the bottom of the window, 0 as they leave at the top.
    // They reach the drawn picture at .59, soon after the last line is in view.
    const way = (top + height - scrollY) / (innerHeight + height);
    if (!height || way <= -.1 || way >= 1.1) return release();
    const next = ((SHADE + SUN) * Math.max(0, Math.min(1, way)) ** 3 - SUN).toFixed(4);
    if (next === light) return;
    if (light === null) words.classList.add('is-moving');
    light = next;
    words.style.setProperty('--light', `${light}em`);
  }

  function start() {
    const controller = new AbortController();
    const { signal } = controller;
    let frame = 0;
    function queue() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    }
    // Pictures, the menu and disclosures above the words all move them.
    function refresh() { measure(); place(); }
    const resized = new ResizeObserver(refresh);
    resized.observe(document.body);
    addEventListener('pageshow', refresh, { signal });
    addEventListener('resize', refresh, { signal });
    addEventListener('scroll', queue, { signal, passive: true });
    return () => {
      controller.abort();
      resized.disconnect();
      cancelAnimationFrame(frame);
      release();
    };
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let stop;
  function sync() {
    stop?.();
    stop = still.matches ? undefined : start();
  }
  still.addEventListener('change', sync);
  sync();
})();
