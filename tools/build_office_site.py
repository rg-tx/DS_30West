"""Build the standalone 30West consulting website from the office homepage."""

import argparse
from pathlib import Path
from shutil import copyfile


ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / "examples/homepage"
BRAND = ROOT / "assets/Logos"
PHOTOGRAPHY = ROOT / "assets/Photography"
LUCIDE = ROOT / "assets/Lucide"
COMPASS = ROOT / "components/Compass/runtime"
COMPASS_FILES = (
    "compass-light.webp", "compass.min.js", "dial-color.webp", "dial-mask.webp",
    "bezel-color.webp", "bezel-mask.webp", "three-LICENSE.txt",
)
PHOTOGRAPHY_FILES = (
    "office-editorial/offer.webp", "office-editorial/listen.webp",
    "office-editorial/test.webp", "office-editorial/choose.webp", "fort-worth-stockyards.webp",
    "travis-fairbairn.webp",
)
PHOTO_CREDITS = """30West homepage photography

Fort Worth Stock Yards gateway — Carol M. Highsmith, 2012
Carol M. Highsmith Archive, Library of Congress, Prints and Photographs Division.
LC-DIG-highsm-18752. Public domain.
https://www.loc.gov/item/2013650796/
https://www.loc.gov/rr/print/res/482_high.html

Travis Fairbairn portrait. Image supplied for 30West Consulting.

The four editorial office photographs are illustrative scenes generated for 30West with OpenAI ImageGen on December 9, 2026.
"""


def build(destination, indexable=False):
    destination.mkdir(parents=True, exist_ok=True)
    if any(destination.iterdir()):
        raise ValueError("Choose an empty output directory.")

    page = (HOME / "index.html").read_text()
    paths = {
        "../../assets/Logos/": "assets/brand/",
        "../../assets/Photography/": "assets/photography/",
        "../../assets/Lucide/": "assets/lucide/",
        "../../components/Compass/runtime/": "assets/compass/",
        "../../components/bundle.": "assets/components.",
        "../../examples/homepage/homepage.": "assets/homepage.",
        "../../tokens.css": "assets/tokens.css",
    }
    for source, target in paths.items():
        page = page.replace(source, target)
    if "../../" in page:
        raise ValueError("A homepage dependency still points outside the site.")
    if indexable:
        page = page.replace('  <meta name="robots" content="noindex,nofollow">\n', "")

    assets = {
        ROOT / "tokens.css": "assets/tokens.css",
        ROOT / "components/bundle.css": "assets/components.css",
        ROOT / "components/bundle.js": "assets/components.js",
        HOME / "homepage.css": "assets/homepage.css",
        HOME / "homepage.js": "assets/homepage.js",
    }
    for name in ("favicon.svg", "30west-wordmark.svg", "30west-wordmark-small.svg"):
        assets[BRAND / name] = "assets/brand/" + name
    for name in COMPASS_FILES:
        assets[COMPASS / name] = "assets/compass/" + name
    for name in PHOTOGRAPHY_FILES:
        assets[PHOTOGRAPHY / name] = "assets/photography/" + name
    for name in ("lucide-homepage.js", "LICENSE.txt"):
        assets[LUCIDE / name] = "assets/lucide/" + name
    for pattern in ("*.woff2", "OFL-*.txt"):
        for font in (ROOT / "fonts").glob(pattern):
            assets[font] = "assets/fonts/" + font.name

    for source, path in assets.items():
        target = destination / path
        target.parent.mkdir(parents=True, exist_ok=True)
        copyfile(source, target)
    (destination / "assets/photography/credits.txt").write_text(PHOTO_CREDITS)
    (destination / "index.html").write_text(page)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="An empty static hosting directory")
    parser.add_argument("--indexable", action="store_true", help="Allow search indexing for a public launch")
    args = parser.parse_args()
    build(args.destination, args.indexable)
