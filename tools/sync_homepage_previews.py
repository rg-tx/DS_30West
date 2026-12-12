"""Refresh component previews for the archived homepage snapshot."""

import argparse
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / "examples/homepage/index.html"
SECTIONS = {
    "Offer": ("work", "What we do", 760),
    "Method": ("how", "How we work", 580),
    "Office": ("office", "Who we are", 560),
    "ConversationBand": ("talk", "Contact us", 540),
}


def section_preview(page, anchor, title, height):
    # Match a whole top-level section, including any more deeply indented children.
    match = re.search(
        rf'^  <section\b[^>]*\bid="{anchor}"[^>]*>.*?^  </section>$',
        page, re.MULTILINE | re.DOTALL,
    )
    if not match:
        raise ValueError(f"Missing homepage section #{anchor}")
    section = match[0].replace('href="#talk"', 'href="../../examples/homepage/index.html#talk"')
    return f'''<!doctype html>
<!-- @dsCard group="Compositions" height={height} subtitle="{title} in the archived homepage snapshot." -->
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} · Archived homepage example · 30West</title>
  <link rel="stylesheet" href="../../tokens.css">
  <link rel="stylesheet" href="../bundle.css">
  <link rel="stylesheet" href="../../examples/homepage/homepage.css">
  <script defer src="../../assets/Lucide/lucide-homepage.js"></script>
  <script defer src="../bundle.js"></script>
  <script defer src="../../examples/homepage/homepage.js"></script>
</head>
<body>
<main>
{section}
</main>
</body>
</html>
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report stale examples without writing.")
    args = parser.parse_args()
    page = HOME.read_text()
    examples = {"HomePage": page}
    for name, (anchor, title, height) in SECTIONS.items():
        examples[name] = section_preview(page, anchor, title, height)
    stale = []
    for name, markup in examples.items():
        path = ROOT / "components" / name / "preview.html"
        if path.is_file() and path.read_text() == markup:
            continue
        if args.check:
            stale.append(name)
        else:
            path.write_text(markup)
    if stale:
        raise SystemExit("Run tools/sync_homepage_previews.py to refresh: " + ", ".join(stale))


if __name__ == "__main__":
    main()
