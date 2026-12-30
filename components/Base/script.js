// Arrivals. An element with [data-arrive] plays its one move the first time it is seen.
// data-arrive=".part" names the part that moves, so the move starts when that part is in view.
// The page holds the finished picture. This script only sets the start, [data-waiting],
// on elements still below the window, so nothing is hidden if it fails or never runs.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const arrive = element => element.removeAttribute('data-waiting');
  const waiting = () => document.querySelectorAll('[data-waiting][data-arrive]');
  function watch(element) {
    const part = (element.dataset.arrive && element.querySelector(element.dataset.arrive)) || element;
    // Half of it, or as much as a short window can show. data-share asks for more, for a
    // part whose words stand at its foot, but never for more than most of the window.
    const share = Math.min(+element.dataset.share, innerHeight * .8 / part.offsetHeight) || Math.min(.5, innerHeight * .45 / part.offsetHeight || .5);
    // The tall margin counts "above the window" as seen, so a jump past it finishes it.
    const seen = new IntersectionObserver(([{ intersectionRatio }]) => {
      if (intersectionRatio < share - .01) return;
      arrive(element);
      seen.disconnect();
    }, { rootMargin: '1000000px 0px 0px 0px', threshold: share });
    element.setAttribute('data-waiting', '');
    seen.observe(part);
  }
  function start() {
    for (const element of document.querySelectorAll('[data-arrive]')) {
      if (!still.matches && element.getBoundingClientRect().top >= innerHeight) watch(element);
    }
  }
  // After a reload or going back, the browser returns the reader to where they were. Wait for
  // that, or the moves around them would play a second time.
  const visit = performance.getEntriesByType?.('navigation')[0]?.type;
  if (!visit || visit === 'navigate') start();
  else addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(start)), { once: true });
  still.addEventListener('change', () => { if (still.matches) waiting().forEach(arrive); });
  addEventListener('beforeprint', () => waiting().forEach(arrive));
  // The keyboard, or a form pointing at a field, can get here before the move is over.
  // For a field, finish at once, so the page scrolls to where the field will be. A button
  // keeps moving smoothly: jumping it would take it out from under the pointer.
  document.addEventListener('focusin', event => {
    const parent = event.target.closest?.('[data-arrive]');
    if (!parent) return;
    arrive(parent);
    if (event.target.matches('input, select, textarea')) for (const move of parent.getAnimations?.({ subtree: true }) ?? []) if (move.transitionProperty === 'transform') move.finish();
  });
})();
