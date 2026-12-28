(() => {
  const header = document.querySelector('.editorial-header');
  const toggle = header?.querySelector('.editorial-header-toggle');
  const menu = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  if (!menu) return;
  window.ThirtyWest.cascade(header);
  const mobile = matchMedia('(max-width: 740px)');
  const routes = [...menu.querySelectorAll('a[href^="#"]')];
  let pendingJump;

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = mobile.matches && !open;
  }

  function syncViewport() {
    const focused = document.activeElement;
    toggle.hidden = !mobile.matches;
    setOpen(false);
    if (mobile.matches && menu.contains(focused)) {
      toggle.focus({ preventScroll: true });
    } else if (!mobile.matches && focused === toggle) {
      routes[0]?.focus({ preventScroll: true });
    }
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

  function dismissOutsideHeader(event) {
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  header.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (isOpen()) setOpen(false);
    if (!routes.includes(link)) return;

    // Let the native link scroll and update the URL. The frame also covers clicks on the current fragment.
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    pendingJump = { event, hash: link.hash, section };
    // Coming back by the same link changes no address, so mark it here too.
    requestAnimationFrame(() => { syncLocation(); finishJump(); });
  });
  document.addEventListener('click', dismissOutsideHeader);
  document.addEventListener('focusin', dismissOutsideHeader);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    event.preventDefault();
    setOpen(false);
    toggle.focus({ preventScroll: true });
  });
  mobile.addEventListener('change', syncViewport);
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
        else if (inside.delete(target)) routes.find(link => link.hash === '#' + target.id)?.removeAttribute('aria-current');
      }
    });
    for (const link of routes) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) watch.observe(section);
    }
  }
  syncViewport();
  syncLocation();
})();
