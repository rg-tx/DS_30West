# Archived 30West consulting homepage example

This example preserves the homepage at the point when the website and Worker moved into their own repository. Use the [current composition](../../components/HomePage/README.md), [Editorial Index preview](../../components/SiteChrome/preview.html) and [CTA examples](../../components/Controls/preview.html) for new work. The archive consists of [index.html](index.html), [homepage.css](homepage.css) and [homepage.js](homepage.js). Production website changes belong in the dedicated website repository.

## Build and serve

Run these commands from the repository root with Python 3. The builder writes `index.html` and an `assets/` directory containing the styles, scripts, fonts, photographs and compass runtime. Choose a fresh directory for each build.

```sh
preview_dir="$(mktemp -d)"
python3 tools/build_office_site.py "$preview_dir"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$preview_dir"
```

Open the [local homepage](http://127.0.0.1:8080/). The footer’s **Free website review** link opens the separate review page on the live Worker. **Contact us** is front end only. Name, Email and Message are editable, and Send message is disabled. [Live review page](https://30west-review.rmgtx.workers.dev/review/)

## Check the page

- At 1440 × 900 with motion enabled, scroll through **How we work** in both directions. The text moves up as the photographs move down, and each passage meets its own photograph.
- At 390 × 844 and 320 × 568, check that the Fort Worth sign is legible and each process photograph follows its text. Turn on the operating system’s reduced-motion setting to see the same static pairs on desktop.
- Use the keyboard to follow **Contact us** from the hero. Tab through Name, Email and Message.

The build includes the image credits at `assets/photography/credits.txt`. [Photography credits](../../assets/Photography/CREDITS.md)

The [browser test suite](../../tests/browser/README.md) checks the served page in Chrome and WebKit, including the distance each process column moves.
