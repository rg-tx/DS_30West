// Arrivals. An element with [data-arrive] plays its one move the first time it is seen.
// The page holds the finished picture. This script only sets the start, [data-waiting],
// on elements still below the window, so nothing is hidden if it fails or never runs.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const arrive = element => element.removeAttribute('data-waiting');
  const waiting = () => document.querySelectorAll('[data-waiting][data-arrive]');
  const seen = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      // Also finish anything a jump has already carried above the window.
      if (!isIntersecting && boundingClientRect.top > 0) continue;
      arrive(target);
      seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -22% 0px' });
  for (const element of document.querySelectorAll('[data-arrive]')) {
    if (still.matches || element.getBoundingClientRect().top < innerHeight) continue;
    element.setAttribute('data-waiting', '');
    seen.observe(element);
  }
  still.addEventListener('change', () => { if (still.matches) waiting().forEach(arrive); });
  addEventListener('beforeprint', () => waiting().forEach(arrive));
  // The keyboard can reach a control before the reader scrolls to it.
  document.addEventListener('focusin', event => {
    const parent = event.target.closest?.('[data-waiting][data-arrive]');
    if (parent) arrive(parent);
  });
})();
