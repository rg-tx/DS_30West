# Archived homepage browser checks

The checks exercise the [website-split snapshot](../../examples/homepage/README.md) at 1440, 390 and 320 pixels. They measure both columns of the archived How we work section in forward and reverse scrolling, and check navigation, the chart, photo loading, reduced motion and the front-end contact form. The [website repository](https://github.com/rg-tx/30west-website) owns the current homepage regression suite.

Run from this directory with Node.js 22 or newer. The default browser is installed Google Chrome. Supply the URL of a running homepage.

```sh
npm ci
npm test -- http://127.0.0.1:8787/
```

For WebKit, install the browser that matches the locked Playwright version and run the same suite.

```sh
npx playwright-core install webkit
BROWSER=webkit npm test -- http://127.0.0.1:8787/
```
