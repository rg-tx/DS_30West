// Links shared when the free website review lived at the Worker root.
(() => {
  const review = document.querySelector('.review-link');
  if (!review || location.pathname !== '/' || new URL(review.href).origin !== location.origin) return;
  function followReviewBookmark() {
    if (location.hash !== '#intake' && location.hash !== '#sample') return;
    const url = new URL(review.href);
    url.search = location.search;
    url.hash = location.hash;
    location.replace(url.href);
  }
  followReviewBookmark();
  window.addEventListener('hashchange', followReviewBookmark);
})();

window.ThirtyWest.cascade();

(() => {
  const host = document.getElementById('compass');
  const runtime = host?.getAttribute('data-compass-runtime');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const permitsMotion = () => !reducedMotion.matches && !navigator.connection?.saveData;
  if (!runtime || !/^https?:$/.test(location.protocol)) return;
  let scene;
  let loading = false;

  // Keep the still's dial marks intact when the operating system switches motion off.
  async function mount() {
    if (!permitsMotion()) return;
    if (scene) {
      host.classList.add('is-live');
      scene.invalidate();
      return;
    }
    if (loading) return;
    loading = true;
    try {
      if (!window.WebGL2RenderingContext) return;
      const assets = new URL(runtime, location.href).href;
      const { mountCompass } = await import(assets + 'compass.min.js');
      if (!permitsMotion()) return;
      const surface = document.createElement('div');
      surface.className = 'compass-live-surface';
      surface.setAttribute('aria-hidden', 'true');
      surface.append(document.createElement('canvas'), host.querySelector('.turn-marks').cloneNode(true), host.querySelector('.turn-label').cloneNode(true));
      host.append(surface);
      scene = await mountCompass(surface, { assets, entrance: 'still', checks: false, interactionOnly: true, reducedMotion: false });
      host.classList.toggle('is-live', permitsMotion());
    } catch {
      host.querySelector('.compass-live-surface')?.remove();
      host.classList.remove('is-live');
    } finally {
      loading = false;
    }
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) host.classList.remove('is-live');
    else mount();
  });
  function onLoad() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(mount);
    else setTimeout(mount, 0);
  }
  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad, { once: true });
})();

window.ThirtyWest.enhanceMobileNav(document.querySelector('.w30-mobile-nav'));

(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('.w30-comparison');
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target);
    for (const target of visible) {
      target.classList.replace('awaiting-entry', 'entered-view');
      observer.unobserve(target);
    }
  }, { threshold: .12 });

  for (const target of targets) {
    target.classList.add('awaiting-entry');
    observer.observe(target);
  }
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    observer.disconnect();
    for (const target of targets) target.classList.remove('awaiting-entry', 'entered-view');
  });
})();

(() => {
  const story = document.querySelector('.method-story');
  if (!story || !('ResizeObserver' in window)) return;
  const stage = story.querySelector('.method-stage');
  const steps = [...stage.querySelectorAll('.method-steps li')];
  const media = matchMedia('screen and (min-width: 900px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)');
  const photoWindow = document.createElement('div');
  photoWindow.className = 'method-window';
  photoWindow.setAttribute('aria-hidden', 'true');
  const film = document.createElement('div');
  film.className = 'method-film';
  for (const step of steps) {
    const image = step.querySelector('img').cloneNode(false);
    image.alt = '';
    film.append(image);
  }
  photoWindow.append(film);
  let distance = 0;
  let frame = 0;

  function draw() {
    frame = 0;
    const travel = stage.getBoundingClientRect().top - story.getBoundingClientRect().top;
    story.style.setProperty('--method-travel', Math.min(distance, Math.max(0, travel)) + 'px');
  }

  function queueDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const copies = steps.map(step => step.querySelector('.method-step-copy'));
  function measure() {
    if (!media.matches) return;
    const tallestCopy = Math.ceil(Math.max(...copies.map(copy => copy.getBoundingClientRect().height)));
    story.style.setProperty('--method-copy-height', tallestCopy + 'px');
    const height = stage.getBoundingClientRect().height;
    distance = height * (steps.length - 1);
    story.style.setProperty('--method-height', height + 'px');
    story.style.setProperty('--method-distance', distance + 'px');
    queueDraw();
  }

  const observer = new ResizeObserver(measure);
  function matchLayout() {
    if (media.matches) {
      stage.append(photoWindow);
      story.classList.add('is-opposing');
      steps.forEach((step, i) => {
        if (i % 2) step.dataset.theme = 'light';
      });
      observer.observe(stage);
      copies.forEach(copy => observer.observe(copy));
      window.addEventListener('scroll', queueDraw, { passive: true });
      measure();
    } else {
      window.removeEventListener('scroll', queueDraw);
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      story.classList.remove('is-opposing');
      steps.forEach(step => step.removeAttribute('data-theme'));
      photoWindow.remove();
    }
  }
  media.addEventListener('change', matchLayout);
  matchLayout();
})();

(() => {
  const oldServiceLinks = ['#people-and-partners', '#cash-and-capital', '#repeat-business'];
  if (oldServiceLinks.includes(location.hash) && document.getElementById('work')) {
    history.replaceState(history.state, '', '#work');
    document.getElementById('work').scrollIntoView();
  }
})();

(() => {
  const ruler = document.querySelector('.page-index');
  if (!ruler) return;
  const links = [...ruler.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  if (sections.some(section => !section)) return;
  const wide = matchMedia('(min-width: 1280px) and (min-height: 580px) and (hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scale = ruler.querySelector('.index-scale');
  const ticks = [];
  for (let i = 0; i < links.length * 5; i++) {
    if (i % 5 === 2) continue;
    const mark = document.createElement('i');
    const position = (i + .5) / (links.length * 5);
    mark.style.setProperty('--position', position * 100 + '%');
    scale.append(mark);
    ticks.push({ mark, position });
  }
  ruler.classList.add('is-enhanced');
  let selected = -1;
  let scrollFrame = 0;
  let pointerFrame = 0;
  let pointerY = null;

  function updateCurrent() {
    scrollFrame = 0;
    const readingLine = innerHeight * .4;
    let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine);
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = links.length - 1;
    if (active === selected) return;
    selected = active;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function queueCurrent() {
    if (wide.matches && !scrollFrame) scrollFrame = requestAnimationFrame(updateCurrent);
  }
  function drawFan() {
    pointerFrame = 0;
    const bounds = scale.getBoundingClientRect();
    for (const { mark, position } of ticks) {
      const distance = Math.abs(pointerY - bounds.top - bounds.height * position);
      const proximity = pointerY === null || reduced.matches ? 0 : Math.max(0, 1 - distance / 80);
      mark.style.setProperty('--fan', 1 + 5 * proximity * proximity);
    }
  }
  function queueFan(y) {
    pointerY = y;
    if (!pointerFrame) pointerFrame = requestAnimationFrame(drawFan);
  }
  ruler.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !reduced.matches) queueFan(event.clientY);
  });
  ruler.addEventListener('pointerleave', () => queueFan(null));
  reduced.addEventListener('change', () => queueFan(null));
  wide.addEventListener('change', queueCurrent);
  window.addEventListener('resize', queueCurrent);
  window.addEventListener('scroll', queueCurrent, { passive: true });
  window.addEventListener('load', queueCurrent, { once: true });
  queueCurrent();
})();
