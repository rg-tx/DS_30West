import assert from 'node:assert/strict';

const sizes = [[320, 568], [390, 844], [1440, 900]];

async function boxWithinWidth(locator, width) {
  const box = await locator.boundingBox();
  assert(box && box.width > 0 && box.x >= -1 && box.x + box.width <= width + 1);
  return box;
}

async function checkStaticProcess(page) {
  assert.equal(await page.locator('.method-story.is-opposing, .method-window:visible').count(), 0);
  const pairs = await page.locator('.method-steps li').evaluateAll(steps => steps.map(step => {
    const photo = step.querySelector('img');
    const bounds = photo.getBoundingClientRect();
    return [step.querySelector('h3').textContent.trim(), photo.src.split('/').pop(), bounds.width, bounds.height];
  }));
  assert.deepEqual(pairs.map(pair => pair.slice(0, 2)), [
    ['Start with the work.', 'listen.webp'],
    ['Work through the options.', 'test.webp'],
    ['Choose the next move.', 'choose.webp'],
  ]);
  for (const [, , width, height] of pairs) assert(width > 100 && height > 100, 'Each step shows its own photograph');
}

async function checkViewport(browser, base, engine, width, height) {
  const phone = width < 500;
  const settings = { viewport: { width, height }, hasTouch: phone, isMobile: phone, reducedMotion: 'reduce' };
  const context = await browser.newContext(settings);
  const errors = [];
  try {
    await context.route('**/*', route => ['GET', 'HEAD'].includes(route.request().method()) ? route.continue() : route.abort());
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('#compass canvas').count(), 0);
    assert.equal(await page.locator('video[autoplay], audio[autoplay]').count(), 0);

    if (phone) {
      const menu = page.locator('.w30-mobile-nav');
      await menu.locator('summary').tap();
      await menu.getByRole('link', { name: 'What we do' }).tap();
      assert.equal(await menu.getAttribute('open'), null);
    } else {
      await page.locator('header').getByRole('link', { name: 'What we do' }).click();
    }
    assert.equal(new URL(page.url()).hash, '#work');
    const examples = page.locator('#work .practice-service h3');
    assert.equal(await examples.count(), 2);
    assert.equal(await examples.first().textContent(), 'Run the business better');
    assert.equal(await examples.last().textContent(), 'Put its value to work');
    for (const example of await examples.all()) {
      const box = await boxWithinWidth(example, width);
      assert(box.y >= -1 && box.y + box.height <= height);
    }
    const photos = await page.locator('.w30-photo').evaluateAll(imgs => Promise.all(imgs.map(async img => {
      img.loading = 'eager';
      await img.decode();
      return [new URL(img.currentSrc).pathname.split('/').pop(), img.naturalWidth, img.naturalHeight, getComputedStyle(img).filter, !!img.alt];
    })));
    assert.deepEqual(photos, [
      ['offer.webp', 1344, 896, 'grayscale(1)', true],
      ['fort-worth-stockyards.webp', 2300, 1559, 'grayscale(1)', true],
      ...['listen.webp', 'test.webp', 'choose.webp'].map(name => [name, 1344, 896, 'grayscale(1)', true]),
      ['travis-fairbairn.webp', 512, 512, 'grayscale(1)', true],
    ]);
    await page.locator('.hero-copy').getByRole('link', { name: 'How we work' }).click();
    assert.equal(new URL(page.url()).hash, '#how');
    assert.equal(await page.locator('#how li').count(), 3);
    await checkStaticProcess(page);
    if (phone) {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await checkStaticProcess(page);
      await page.emulateMedia({ reducedMotion: 'reduce' });
    }

    const chart = page.locator('#pressure figure');
    assert.deepEqual(await chart.locator('dd strong').allTextContents(), ['73%', '54%', '50%']);
    assert.deepEqual(await chart.locator('dt').allTextContents(), ['Rising costs of goods, services or wages', 'Paying operating expenses', 'Uneven cash flow']);
    assert.match(await chart.locator('figcaption').innerText(), /6,500.*multiple answers/);
    assert.match(await chart.getByRole('link').getAttribute('href'), /fedsmallbusiness.org.*#page=9$/);
    const fills = await chart.locator('.comparison-fill').evaluateAll(els => els.map(el => {
      const chart = el.closest('figure');
      const axis = chart.querySelector('.comparison-scale').getBoundingClientRect();
      const fill = el.getBoundingClientRect();
      return getComputedStyle(chart.querySelector('dl')).gridAutoFlow === 'row' ? fill.width / axis.width : fill.height / axis.height;
    }));
    fills.forEach((value, i) => assert(Math.abs(value - [.73, .54, .5][i]) <= .012));

    const entry = page.locator('.hero-copy').getByRole('link', { name: 'Contact us' });
    await entry.click();
    assert.equal(new URL(page.url()).hash, '#talk');
    const contact = page.locator('#talk');
    const heading = await boxWithinWidth(contact.getByRole('heading', { name: 'Contact us' }), width);
    const fields = contact.getByRole('textbox');
    assert.equal(await fields.count(), 3);
    const name = await boxWithinWidth(fields.nth(0), width);
    assert(heading.y >= -1 && heading.y + heading.height <= height);
    assert(name.y >= -1 && name.y + name.height <= height);
    if (phone) assert(heading.y + heading.height < name.y);
    else assert(heading.x + heading.width <= name.x);
    for (const label of ['Name','Email','Message']) {
      const field = contact.getByRole('textbox', { name: label, exact: true });
      assert(await field.isEditable());
      await boxWithinWidth(field, width);
    }
    assert(await contact.getByRole('button', { name: 'Send message' }).isDisabled());
    assert.equal(await contact.locator('form[action], a[href^="mailto:"]').count(), 0);
    assert.equal(await page.locator('#office').getByText('Travis Fairbairn', {exact:true}).count(), 1);
    const rail = page.getByRole('navigation', { name: 'On this page', includeHidden: true });
    assert.equal(await rail.isVisible(), !phone);
    if (!phone) {
      await page.waitForFunction(() => document.querySelector('.page-index [aria-current]')?.hash === '#talk');
      const destinations = await rail.locator('a').evaluateAll(links => links.map(a => a.hash));
      assert.deepEqual(destinations, ['#top','#work','#how','#pressure','#office','#talk']);
      await rail.getByRole('link', { name: 'Who we are' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, '#office');
    }
    const mismatches = await page.locator('.w30-link[aria-label], .w30-button[aria-label]').evaluateAll(
      els => els.filter(el => el.textContent.trim() !== el.getAttribute('aria-label')).map(el => el.getAttribute('aria-label')));
    assert.deepEqual(mismatches, []);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await page.getByRole('contentinfo').getByRole('link', { name: 'Free website review' }).click();
    assert.equal(new URL(page.url()).pathname, '/review/');
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }

  const native = await browser.newContext({ ...settings, javaScriptEnabled: false });
  try {
    const page = await native.newPage();
    await page.goto(base);
    await page.locator('.hero-copy a[href="#talk"]').click();
    assert.equal(new URL(page.url()).hash, '#talk');
    assert(await page.getByRole('textbox', { name: 'Name', exact: true }).isVisible());
    assert(await page.getByRole('button', { name: 'Send message' }).isDisabled());
    await checkStaticProcess(page);
    assert.equal(await page.locator('.page-index').isVisible(), !phone);
  } finally {
    await native.close();
  }
  console.log(engine + ' passed at ' + width + ' × ' + height);
}

async function checkProcessScroll(browser, base, engine) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  try {
    const page = await context.newPage();
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const stage = page.locator('.method-story.is-opposing .method-stage');
    await stage.waitFor();
    const { start, stride } = await stage.evaluate(stage => {
      const story = stage.closest('.method-story').getBoundingClientRect();
      const height = stage.getBoundingClientRect().height;
      const count = stage.querySelectorAll('.method-steps li').length;
      return { start: scrollY + story.top - parseFloat(getComputedStyle(stage).top), stride: (story.height - height) / (count - 1) };
    });
    let previous;
    let largestError = 0;
    for (const beat of [0, .25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 1.75, 1.5, 1.25, 1, .75, .5, .25, 0]) {
      const current = await stage.evaluate(async (stage, position) => {
        scrollTo({ top: position, behavior: 'instant' });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const headings = [...stage.querySelectorAll('.method-steps h3')];
        const photos = headings.map(heading => {
          const source = heading.closest('li').querySelector('img').src;
          return [...stage.querySelectorAll('.method-window img')].find(photo => photo.src === source);
        });
        const bounds = stage.getBoundingClientRect();
        const atCenter = element => {
          const box = element.getBoundingClientRect();
          const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
          return element.contains(hit);
        };
        return {
          top: bounds.top, bottom: bounds.bottom, viewport: innerHeight,
          headingY: headings[1].getBoundingClientRect().top, photoY: photos[1].getBoundingClientRect().top,
          headingsVisible: headings.map(atCenter), photosVisible: photos.map(atCenter),
        };
      }, start + stride * beat);
      assert(current.top >= -1 && current.bottom <= current.viewport + 1, 'Both columns must fit in the pinned stage');
      if (Number.isInteger(beat)) {
        assert(current.headingsVisible[beat] && current.photosVisible[beat], 'Both members of pair ' + beat + ' must be visible');
      }
      if (previous) {
        const copyTravel = current.headingY - previous.headingY;
        const imageTravel = current.photoY - previous.photoY;
        const direction = Math.sign(beat - previous.beat);
        assert(copyTravel * direction < -10, 'Copy must travel opposite the scroll direction at beat ' + beat);
        assert(imageTravel * direction > 10, 'Photo must travel against the copy at beat ' + beat);
        const mismatch = Math.abs(copyTravel + imageTravel);
        assert(mismatch <= 3, 'Text and photo travel differ by ' + mismatch + ' px at beat ' + beat);
        largestError = Math.max(largestError, mismatch);
      }
      previous = { beat, ...current };
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await stage.waitFor({ state: 'hidden' });
    await checkStaticProcess(page);
    console.log(engine + ' passed two-column desktop motion in both directions (largest difference ' +
      largestError.toFixed(2) + ' px) and live reduced-motion changes');
  } finally {
    await context.close();
  }
}

// Both the standalone site and the Worker run these checks with their own Playwright install.
export async function runHomepageChecks({ chromium, webkit }) {
  const base = process.argv[2] || 'http://127.0.0.1:8787/';
  const engine = process.env.BROWSER || 'chrome';
  assert(['chrome', 'webkit'].includes(engine), 'Choose chrome or webkit');
  const browser = engine === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
  try {
    for (const [width, height] of sizes) await checkViewport(browser, base, engine, width, height);
    await checkProcessScroll(browser, base, engine);
  } finally {
    await browser.close();
  }
}
