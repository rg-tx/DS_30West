#!/usr/bin/env node
// Keeps the website and the system the same.
//   node tools/site.mjs <website folder>           installs the built files in the site, and records the site's markup here
//   node tools/site.mjs <website folder> --check   writes nothing; fails when the two differ
// Styles, motion, tokens, fonts and the reference page go from here to the site.
// Section markup, which holds the words, goes from the site to components/<Name>/*.html.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), check = args.includes('--check'), folder = args.find(a => !a.startsWith('-'));
if (!folder) { console.error('Usage: node tools/site.mjs <website folder> [--check]'); process.exit(2); }
const site = path.resolve(folder, 'public');
if (!fs.existsSync(path.join(site, 'consulting-assets'))) { console.error(`${site} is not the 30West website`); process.exit(2); }

// The whole element that starts at the first match, found by counting its own tag.
export function element(html, start) {
  const from = html.search(start);
  if (from < 0) return null;
  const name = html.slice(from).match(/^<([a-z]+)/i)[1], tag = new RegExp(`<(/?)${name}\\b[^>]*>`, 'gi');
  tag.lastIndex = from;
  for (let depth = 0, m; (m = tag.exec(html));) if (!(depth += m[1] ? -1 : 1)) return html.slice(from, tag.lastIndex);
  return null;
}
const record = {
  'SiteChrome/header.html': ['index.html', /<header class="editorial-header"/],
  'Compass/markup.html': ['index.html', /<section class="hero-panel"/],
  'Firm/markup.html': ['index.html', /<section [^>]*id="work"/],
  'Rest/markup.html': ['index.html', /<section [^>]*id="rest"/],
  'Principles/markup.html': ['index.html', /<section [^>]*id="principles"/],
  'Intake/markup.html': ['index.html', /<section [^>]*id="case-study"/],
  'Method/markup.html': ['index.html', /<section [^>]*id="how"/],
  'SurveyChart/markup.html': ['index.html', /<section [^>]*id="pressure"/],
  'Office/markup.html': ['index.html', /<section [^>]*id="office"/],
  'Partners/markup.html': ['index.html', /<section [^>]*id="partners"/],
  'Invite/markup.html': ['index.html', /<section [^>]*id="website-review"/],
  'ConversationBand/markup.html': ['index.html', /<section [^>]*id="talk"/],
  'SiteChrome/footer.html': ['index.html', /<footer class="footer-lume"/],
  'Review/markup.html': ['review/index.html', /<main\b/],
  'Review/credits.html': ['photo-credits/index.html', /<main\b/],
  'Report/markup.html': ['sample-report.html', /<main\b/],
};
const problems = [];
let changed = 0;
function put(file, text, label) {
  const now = fs.existsSync(file) ? fs.readFileSync(file) : null, next = Buffer.isBuffer(text) ? text : Buffer.from(text);
  if (now?.equals(next)) return;
  if (check) return void problems.push(label);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, next);
  console.log('updated ' + label); changed++;
}
for (const [name, [page, start]] of Object.entries(record)) {
  const found = element(fs.readFileSync(path.join(site, page), 'utf8'), start);
  if (!found) { problems.push(`${page} has no section for ${name}`); continue; }
  put(path.join(root, 'components', name), found + '\n', `components/${name}`);
}
const run = file => execFileSync(process.execPath, [path.join(root, 'tools', file), ...(check ? ['--check'] : [])], { stdio: 'inherit' });
try { run('build.mjs'); run('showcase.mjs'); } catch { problems.push('the system itself is out of date'); }
const read = (...p) => fs.readFileSync(path.join(root, ...p)), assets = path.join(site, 'consulting-assets');
put(path.join(assets, 'tokens.css'), read('tokens.css'), 'site: tokens.css');
put(path.join(assets, '30west.css'), read('dist/30west.css'), 'site: 30west.css');
put(path.join(assets, '30west.js'), read('dist/30west.js'), 'site: 30west.js');
put(path.join(site, 'system/index.html'), read('dist/system.html'), 'site: /system/');
for (const font of fs.readdirSync(path.join(root, 'fonts'))) put(path.join(assets, 'fonts', font), read('fonts', font), `site: fonts/${font}`);

for (const p of problems) console.error('DIFFERENT ' + p);
if (problems.length) { console.error('Run node tools/site.mjs <website folder>, look at the changes, then commit both repositories.'); process.exitCode = 1; }
else console.log(check ? 'The site and the system match.' : changed ? 'The site and the system match again.' : 'Nothing to update.');
