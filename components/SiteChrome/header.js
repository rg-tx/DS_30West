// A copy of the menu part of the website's homepage.js, for preview.html in this folder.
// The website is the source: change it there first, then here.
// The menu: one button and one sheet of links, at every size. The sheet is part of the page.
// Opening it slides the page down off the names, and closing it slides the page back over them.
(() => {
  const header = document.querySelector('.editorial-header');
  const toggle = header?.querySelector('.editorial-header-toggle');
  if (!toggle) return;
  const menu = document.getElementById(toggle.getAttribute('aria-controls'));
  const page = header.nextElementSibling;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const routes = [...header.querySelectorAll('a.w30-link[href^="#"]')];
  let pendingJump;
  let slide;
  let pressing = false;

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  // The layout changes at once, so links and focus land in the right place. Only the picture of the page slides.
  function setOpen(open, smooth = true) {
    const from = page.getBoundingClientRect().top;
    slide?.cancel();
    menu.removeAttribute('data-leaving');
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = menu.inert = !open;
    const to = page.getBoundingClientRect().top;
    // The bar is out of sight above. Opening brings it back, and closing must not move what you are reading.
    if (from < 0) return open ? header.scrollIntoView({ behavior: 'instant' }) : scrollBy({ top: to - from, behavior: 'instant' });
    if (!smooth || still.matches || from === to) return;
    menu.toggleAttribute('data-leaving', !open);
    const token = name => getComputedStyle(header).getPropertyValue(name).trim();
    slide = page.animate({ transform: [`translateY(${from - to}px)`, 'none'] }, {
      duration: parseFloat(token(open ? '--move-frame' : '--move-answer')),
      easing: token('--ease-frame'),
    });
    slide.onfinish = () => menu.removeAttribute('data-leaving');
  }

  function syncLocation() {
    for (const link of routes) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function finishJump() {
    if (!pendingJump) return;
    const { event, hash, section } = pendingJump;
    if (!event.defaultPrevented && location.hash !== hash) return;
    pendingJump = undefined;
    if (!event.defaultPrevented && document.activeElement !== section) section.focus({ preventScroll: true });
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  header.addEventListener('click', event => {
    pendingJump = undefined;
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    // The browser is about to jump, so the page must already be where it belongs.
    if (isOpen()) setOpen(false, false);
    if (!routes.includes(link)) return;

    // Let the native link scroll and update the URL. The frame also covers clicks on the current fragment.
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    pendingJump = { event, hash: link.hash, section };
    // Coming back by the same link changes no address, so mark it here too.
    requestAnimationFrame(() => { syncLocation(); finishJump(); });
  });

  // A click outside, or the keyboard leaving the header, closes the menu. While a mouse button or
  // finger is down the page holds still, so the press still lands on what was pressed.
  for (const type of ['mousedown', 'mouseup']) document.addEventListener(type, () => { pressing = type === 'mousedown'; }, true);
  document.addEventListener('click', event => {
    if (isOpen() && !header.contains(event.target)) setOpen(false, !event.target.closest?.('a'));
  });
  document.addEventListener('focusin', event => {
    if (header.contains(event.target)) return;
    // Native fragment navigation can focus the section before hashchange.
    // A later fallback must never pull focus back from a reader's next control.
    pendingJump = undefined;
    if (!isOpen() || pressing) return;
    setOpen(false, false);
    event.target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    event.preventDefault();
    setOpen(false);
    toggle.focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', () => {
    syncLocation();
    finishJump();
  });
  // The line marks the section you are in. It goes when you leave.
  if ('IntersectionObserver' in window) {
    const inside = new Set();
    const watch = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inside.add(target);
        else if (inside.delete(target)) for (const link of routes) if (link.hash === '#' + target.id) link.removeAttribute('aria-current');
      }
      // A section that only touches the edge of the window is not in it.
    }, { rootMargin: '-1px' });
    for (const link of routes) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) watch.observe(section);
    }
  }
  toggle.hidden = false;
  menu.hidden = menu.inert = true;
  syncLocation();
})();
