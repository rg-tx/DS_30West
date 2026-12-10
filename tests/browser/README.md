# Homepage browser checks

The checks exercise the consulting homepage at 1440, 390 and 320 pixels. They measure both columns of the How we work section during forward and reverse scrolling and check navigation, the chart, photo loading, reduced motion and the front-end contact form.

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
