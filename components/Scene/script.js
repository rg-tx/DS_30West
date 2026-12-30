// Layered scenes after Osmo’s parallax component on 21st.dev. At the top of the
// viewport each layer returns to the same composition as the static picture.
(() => {
  const scenes = Array.from(document.querySelectorAll('[data-depth-scene]'), scene => ({
    scene,
    visible: false,
    layers: Array.from(scene.querySelectorAll('[data-depth]'), layer => ({
      layer, depth: Number(layer.dataset.depth),
      approach: Number(layer.dataset.approach ?? layer.dataset.depth), offset: null,
      reads: Boolean(layer.querySelector('p')),
    })).filter(part => part.depth > 0),
  }));
  if (!scenes.length || !('ResizeObserver' in window)) return;
  // A staircase starts level and climbs to its place as it rises up the screen.
  // It begins where the level steps come into view, so the whole climb is seen.
  const climbs = Array.from(document.querySelectorAll('[data-climb] > *'), step => ({ step, value: null }));

  let documentHeight;
  function measure() {
    documentHeight = document.documentElement.scrollHeight;
    for (const item of climbs) {
      const { step } = item, stairs = step.parentElement, first = stairs.firstElementChild;
      const stacked = stairs.children[1].offsetLeft === first.offsetLeft;
      item.top = stairs.getBoundingClientRect().top + scrollY - stairs.offsetTop + (stacked ? step : first).offsetTop;
    }
    for (const item of scenes) {
      const rect = item.scene.getBoundingClientRect();
      item.top = rect.top + scrollY;
      item.height = rect.height;
      for (const part of item.layers) {
        const { layer } = part;
        // Leave headroom for type. Only the artwork hidden behind another
        // layer can rise beyond its bottom edge on approach.
        if (layer.matches('h2')) part.spare = layer.offsetTop / 2;
        else if (layer.hasAttribute('data-covered')) part.spare = Infinity;
        else part.spare = Math.max(0, layer.offsetTop + layer.offsetHeight - rect.height - 2);
      }
    }
  }

  function release(item) {
    item.visible = false;
    item.scene.classList.remove('is-moving');
    for (const part of item.layers) {
      part.layer.style.removeProperty('transform');
      part.offset = null;
    }
  }

  function place() {
    // Read viewport state once, before changing any styles.
    // Elastic scrolling can take WebKit outside the document. The visual
    // viewport determines visibility, never the artwork's registration.
    const scroll = Math.max(0, Math.min(scrollY, documentHeight - innerHeight));
    const inset = window.visualViewport?.offsetTop ?? 0;
    const viewport = window.visualViewport?.height ?? innerHeight;
    for (const item of climbs) {
      const part = Math.max(0, Math.min(1, (viewport * .93 - (item.top - scroll)) / (viewport * .5)));
      // They come into view already a third of the way up.
      const climb = (1 - (1 - part) ** 2 * .65).toFixed(4);
      if (climb === item.value) continue;
      item.value = climb;
      item.step.style.setProperty('--climb', climb);
    }
    for (const item of scenes) {
      const past = scroll - item.top;
      if (!item.height || past + inset <= -viewport || past + inset >= item.height) {
        if (item.visible) release(item);
        continue;
      }
      if (!item.visible) {
        item.visible = true;
        item.scene.classList.add('is-moving');
      }
      // Ease into the available bleed instead of hitting a hard stop.
      // The exit stays linear and the original composition is exact at zero.
      const travel = past < 0 ? item.height * Math.tanh(past / item.height) * .6 : past;
      // A layer with a negative approach waits below its place, by that share of the scene's
      // height, and rises as the scene comes up. It slows down before it stops.
      const away = Math.max(0, Math.min(1, -past / (item.height * .6)));
      const low = item.height * away * away * (3 - 2 * away);
      for (const part of item.layers) {
        const depth = past < 0 ? part.approach : part.depth;
        let y = depth < 0 ? low * -depth : Math.max(travel * depth, -part.spare);
        // Words land on whole pixels of the screen, so they stay sharp wherever you stop.
        if (part.reads) y = Math.round(y * devicePixelRatio) / devicePixelRatio;
        y = y.toFixed(2);
        if (y === part.offset) continue;
        part.offset = y;
        part.layer.style.transform = `translateY(${y}px)`;
      }
    }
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
    // The mobile menu above main and disclosures inside it both move scenes.
    function refresh() { measure(); place(); }
    const resized = new ResizeObserver(refresh);
    resized.observe(document.body);
    for (const item of scenes) resized.observe(item.scene);
    addEventListener('pageshow', refresh, { signal });
    addEventListener('resize', refresh, { signal });
    window.visualViewport?.addEventListener('resize', queue, { signal });
    window.visualViewport?.addEventListener('scroll', queue, { signal, passive: true });
    addEventListener('scroll', queue, { signal, passive: true });
    return () => {
      controller.abort();
      resized.disconnect();
      cancelAnimationFrame(frame);
      for (const item of scenes) if (item.visible) release(item);
      for (const item of climbs) { item.step.style.removeProperty('--climb'); item.value = null; }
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
