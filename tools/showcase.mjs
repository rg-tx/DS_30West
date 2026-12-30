#!/usr/bin/env node
// Builds the live reference page, dist/system.html, from tokens.json, the built styles and the recorded markup.
//   node tools/showcase.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');
const tokens = JSON.parse(read('tokens.json')), css = read('dist/30west.css'), js = read('dist/30west.js');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const used = name => new RegExp(`var\\(--${name}[,)]`).test(css) || js.includes(`'--${name}'`);
const values = Object.fromEntries(tokens.color.tokens.map(t => [t.name, t]));
const color = (name, seen = 0) => {
  let v = values[name]?.value;
  if (v && typeof v === 'object') v = v.light;
  const ref = /^\{([\w-]+)\}$/.exec(v ?? '');
  return ref && seen < 6 ? color(ref[1], seen + 1) : v;
};

// A component's README says what it is for. The first paragraph and the move are shown here.
function about(name) {
  const text = read('components', name, 'README.md').split('\n');
  const plain = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return { title: plain(text[0].replace(/^# /, '')), use: plain(text.slice(1).find(l => l.trim())), move: plain((text.find(l => l.startsWith('**Move:**')) ?? '').replace('**Move:** ', '')) };
}

const planes = ['sage', 'concrete', 'sand', 'yellow', 'sky'].map(n => `
      <div class="sun-plane sys-plane" style="--ground: var(--plane-${n}); --shade: var(--plane-${n}-shade)">
        <p class="sys-plane-text"><span class="sys-name">${n[0].toUpperCase() + n.slice(1)}</span><span class="sys-spec">${color('plane-' + n)}</span><span class="sys-spec">shade ${color(`plane-${n}-shade`)}</span></p>
      </div>`).join('');
const inks = tokens.color.tokens.filter(t => used(t.name) && !t.name.startsWith('plane-') && /^#/.test(color(t.name) ?? '')).map(t => `
        <li><span class="sys-chip" style="--ground: var(--${t.name})"></span><span class="sys-name">${t.name}</span><span class="sys-spec">${color(t.name)}</span><span class="sys-use">${esc(t.usage.replace(/^Raw\. /, '').split(/(?<=\.) /)[0])}</span></li>`).join('');

const sheets = tokens.type.groups.filter(g => g.name.startsWith('Website')).flatMap(g => g.styles);
const tracking = { 'page-title': 'title', 'page-lead': 'lead', 'page-intro': 'intro', 'page-copy': 'copy', 'page-body': 'copy', 'page-label': 'copy' };
const type = sheets.map(s => `
      <div class="sys-row">
        <div><p class="sys-name">${s.name}</p><p class="sys-spec" data-type-spec></p></div>
        <div><p class="sys-sample" style="font: var(--text-${s.name})${tracking[s.name] ? `; letter-spacing: var(--tracking-${tracking[s.name]})` : '; letter-spacing: 0'}">${esc(s.sample ?? 'Show us how a job gets from the first call to the final invoice.')}</p><p class="sys-use">${esc(s.usage)}</p></div>
      </div>`).join('');

const list = (group, test) => tokens[group].tokens.filter(t => used(t.name) && test(t));
const space = `<ul class="sys-steps">${list('spacing', () => true).map(t => `<li><i style="--w: var(--${t.name})" aria-hidden="true"></i><span class="sys-spec">${parseFloat(t.value)}</span></li>`).join('')}</ul>`;
const layout = list('layout', t => /pad|gap|rise|container|gutter/.test(t.name)).map(t => `
      <div class="sys-row"><div><p class="sys-name">${t.name}</p><p class="sys-spec">${esc(t.value)}</p></div><p class="sys-use">${esc(t.usage)}</p></div>`).join('');

const run = (t, time, curve) => `
        <div class="sys-row"><div><p class="sys-name">${t.name}</p><p class="sys-spec">${esc(t.value)}</p></div><div><div class="sys-run" style="--time: ${time}; --curve: ${curve}" aria-hidden="true"><i></i></div><p class="sys-use">${esc(t.usage)}</p></div></div>`;
const times = list('dynamics', t => t.name.startsWith('move-') && /ms$/.test(t.value)).sort((a, b) => parseFloat(a.value) - parseFloat(b.value)).map(t => run(t, `var(--${t.name})`, t.name === 'move-wait' ? 'linear' : t.name === 'move-land' ? 'var(--ease-land)' : 'var(--ease-arrive)')).join('');
const curves = list('dynamics', t => t.name.startsWith('ease-')).map(t => run(t, 'var(--move-arrive-wide)', `var(--${t.name})`)).join('');

const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const controls = `
      <div class="sys-controls">
        <div><p class="sys-name">Button</p><button class="w30-button" type="button">Send message ${arrow}</button></div>
        <div><p class="sys-name">Quiet button</p><button class="w30-button w30-button--quiet" type="button">Read more</button></div>
        <div><p class="sys-name">Sending</p><button class="w30-button" type="button" aria-busy="true">Sending</button></div>
        <div><p class="sys-name">Not available</p><button class="w30-button" type="button" disabled>Send message ${arrow}</button></div>
        <div><p class="sys-name">Link</p><a class="w30-link" href="#controls">Free website review</a></div>
        <div class="w30-field"><label for="sys-text">Name</label><input class="w30-input" id="sys-text" type="text" autocomplete="off"></div>
        <div class="w30-field"><label for="sys-select">I’m looking to <span>(optional)</span></label><span class="w30-select"><select class="w30-input" id="sys-select"><option>Select a goal</option><option>Not sure yet</option></select></span></div>
        <div class="w30-field"><label for="sys-error">Email</label><input class="w30-input" id="sys-error" type="text" autocomplete="off" aria-invalid="true" aria-describedby="sys-error-text" value="name@"><p class="w30-error" id="sys-error-text"><span class="w30-needle" aria-hidden="true"></span>Enter a valid email address.</p></div>
      </div>`;

// Section markup is the website's own. The form on this page can never be sent.
const inert = s => s.replace(/<form\b([^>]*?) action="[^"]*" method="post"([^>]*?) hidden>/g, '<form$1 data-inert$2>').replace(/ *<p id="contact-fallback">.*<\/p>\n/, '').replace(/(<button class="w30-button" type="submit") disabled/, '$1');
const markup = (name, file = 'markup.html') => inert(read('components', name, file)).trimEnd();
const again = { Rest: 1, SurveyChart: 1, Office: 1, Partners: 1, Invite: 1, ConversationBand: 1, SiteChrome: 1 };
const live = (name, html, extra = '') => {
  const a = about(name);
  return `
    <div class="sys-live" id="sys-${name.toLowerCase()}">
      <div class="w30-wrap w30-grid sys-label">
        <h3>${a.title}</h3>
        <div><p>${a.use}</p><p class="sys-use">${a.move}${extra}</p><p class="sys-spec">components/${name}</p></div>
        ${again[name] ? '<button class="w30-link sys-again" type="button" hidden>Play again</button>' : ''}
      </div>
${html}
    </div>`;
};
const rest = fs.readdirSync(path.join(root, 'components')).filter(n => fs.existsSync(path.join(root, 'components', n, 'README.md')) && /Not used on the website/.test(read('components', n, 'README.md')));

const page = `<!doctype html>
<!-- Generated by tools/showcase.mjs in DS_30West. Do not edit. -->
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>Design system · 30West</title>
  <link rel="icon" href="/consulting-assets/brand/favicon.svg">
  <link rel="stylesheet" href="/consulting-assets/tokens.css">
  <link rel="stylesheet" href="/consulting-assets/compass/gemini-hero.css">
  <link rel="stylesheet" href="/consulting-assets/30west.css">
  <style>
${read('tools/showcase.css').trim()}
  </style>
  <script defer src="/consulting-assets/homepage.js"></script>
  <script defer src="/consulting-assets/30west.js"></script>
</head>
<body id="top">
<a class="w30-skip" href="#main">Skip to main content</a>
<header class="sun-plane sys-head">
  <div class="w30-wrap">
    <div class="sys-mast">
      <a href="/" aria-label="30West home"><img src="/consulting-assets/brand/30west-wordmark.svg" width="132" height="41" alt=""></a>
      <nav aria-label="On this page"><ul class="sys-nav">${[['color', 'Color'], ['type', 'Type'], ['space', 'Space'], ['motion', 'Motion'], ['controls', 'Controls'], ['sections', 'Sections']].map(([id, t]) => `<li><a class="w30-link" href="#${id}">${t}</a></li>`).join('')}</ul></nav>
    </div>
    <h1>Design system</h1>
    <p>Everything here is live. This page uses the same files and the same markup as the website, so it shows what the site really does.</p>
  </div>
</header>
<main id="main" tabindex="-1">
  <section class="sys-part" id="color">
    <div class="w30-wrap"><h2>Color</h2><p>Five planes come from the buildings in our photographs. Shade always falls at the same angle. Use one plane at a time, large, with ink on it.</p></div>
    <div class="sys-planes">${planes}
    </div>
    <div class="w30-wrap"><h3 class="w30-marker">Ink, paper and marks</h3><ul class="sys-inks">${inks}
      </ul></div>
  </section>
  <section class="sys-part" id="type">
    <div class="w30-wrap"><h2>Type</h2><p>${['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'][sheets.length] ?? sheets.length} styles for reading. Titles inside a picture are sized with the picture instead, so they stay in place in it.</p>${type}
    </div>
  </section>
  <section class="sys-part" id="space">
    <div class="w30-wrap"><h2>Space</h2><p>Twelve columns. Titles start on the first. Reading text starts on the fifth or the eighth.</p>
      <div class="sys-columns" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i>${i + 1}</i>`).join('')}</div>${layout}
      <h3 class="w30-marker">Steps</h3><p class="sys-use">Use them by name: space-16 is 16px.</p>${space}
    </div>
  </section>
  <section class="sys-part sys-play" id="motion">
    <div class="w30-wrap"><h2>Motion</h2><p>Each section makes one move, once, and it shows something: a needle finds its number, a wait gets shorter. Nothing loops except the compass.</p>
      <button class="w30-button" type="button" data-play>Play them all</button>
      <h3 class="w30-marker">Times</h3>${times}
      <h3 class="w30-marker">Curves</h3>${curves}
    </div>
  </section>
  <section class="sys-part" id="controls">
    <div class="w30-wrap"><h2>Controls</h2><p>${about('Controls').use} ${about('Controls').move}</p>${controls}
    </div>
  </section>
  <section class="sys-part" id="sections">
    <div class="w30-wrap"><h2>Sections</h2><p>The homepage from top to bottom. The menu works, the scenes move as you scroll and the gauge takes a choice. The form is only a drawing here and cannot be sent.</p></div>
${live('Compass', markup('SiteChrome', 'header.html') + '\n' + markup('Compass').replace(/<h1>([\s\S]*?)<\/h1>/, '<h1 role="presentation">$1</h1>'))}
${['Firm', 'Rest', 'Principles', 'Intake', 'Method', 'SurveyChart', 'Office', 'Partners', 'Invite', 'ConversationBand'].map(n => live(n, markup(n))).join('\n')}
${live('SiteChrome', markup('SiteChrome', 'footer.html'))}
  </section>
  <section class="sys-part" id="pages">
    <div class="w30-wrap"><h2>Quiet pages</h2><p>${about('Review').use}</p>
      <ul class="sys-nav"><li><a class="w30-link" href="/review/">Free website review</a></li><li><a class="w30-link" href="/sample-report.html">Sample report</a></li><li><a class="w30-link" href="/photo-credits/">Photo credits</a></li></ul>
      <h3 class="w30-marker">Kept from the earlier design</h3>
      <p>These drawings are for reports and workshops. The website does not use them.</p>
      <ul class="sys-rest">${rest.map(n => `<li>${n}</li>`).join('')}</ul>
    </div>
  </section>
</main>
<script>
// Only what a reference page needs: read sizes back, play a move again and keep the form from being sent.
document.querySelectorAll('[data-inert]').forEach(form => form.addEventListener('submit', event => event.preventDefault()));
const sizes = () => document.querySelectorAll('.sys-sample').forEach(sample => {
  const s = getComputedStyle(sample);
  sample.closest('.sys-row').querySelector('[data-type-spec]').textContent = Math.round(parseFloat(s.fontSize) * 10) / 10 + 'px, ' + s.fontWeight;
});
sizes();
addEventListener('resize', sizes);
document.querySelector('[data-play]').addEventListener('click', event => {
  const part = event.target.closest('.sys-play');
  part.classList.remove('is-playing');
  void part.offsetWidth;
  part.classList.add('is-playing');
});
for (const button of document.querySelectorAll('.sys-again')) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
  button.hidden = false;
  button.addEventListener('click', () => {
    // Our team has three moves. The others have one.
    const targets = [...button.closest('.sys-live').querySelectorAll('[data-arrive]')];
    const each = change => { targets.forEach(change); void targets[0].offsetWidth; };
    each(target => { target.classList.add('sys-still'); target.setAttribute('data-waiting', ''); });
    targets[0].scrollIntoView({ block: 'center' });
    requestAnimationFrame(() => {
      each(target => target.classList.remove('sys-still'));
      setTimeout(() => each(target => target.removeAttribute('data-waiting')), 250);
    });
  });
}
</script>
</body>
</html>
`;
const file = path.join(root, 'dist/system.html');
if (process.argv.includes('--check')) {
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== page) { console.error('PROBLEM dist/system.html is out of date. Run node tools/showcase.mjs'); process.exitCode = 1; }
} else { fs.writeFileSync(file, page); console.log(`wrote dist/system.html (${Math.round(page.length / 1024)} KB)`); }
