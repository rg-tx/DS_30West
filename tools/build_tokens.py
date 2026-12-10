#!/usr/bin/env python3
"""build_tokens.py: write tokens.css from tokens.json.

tokens.json is the source of truth. tokens.css is its mirror and is never
edited by hand: change tokens.json, then run this.

    python3 build_tokens.py tokens.json tokens.css           # write
    python3 build_tokens.py tokens.json tokens.css --check   # compare only
    python3 build_tokens.py tokens.json -                    # print to stdout

--check writes nothing. It exits 0 when the file on disk is byte-identical
to what would be generated and 1 (after printing a unified diff) when it is
not. Exit 2 means tokens.json itself is wrong (see "Checks" below).

Python 3 standard library only. Nothing here names a token: every line of
output comes from the data, in the order the data is written, so tokens can
be added, renamed, reordered or removed without touching this file.

What is written, in order
-------------------------
1. Header comment: `/* <name> — generated from tokens.json */`.

2. Colour, default theme: `:root, [data-theme="<first theme id>"] { ... }`
   One line per entry of color.tokens, in JSON order, each followed by its
   usage as a comment. A value that is a `{light, dark}` object contributes
   its value for the first theme. `{token-name}` becomes `var(--token-name)`;
   anything else (a hex, an rgba) is written as it stands.

3. Colour, every other theme: `[data-theme="<id>"] { ... }`, no comments.
   Holds every colour token that is NOT a plain literal, in JSON order:
     - a `{light, dark}` object: its value for that theme;
     - a single reference such as `"{black-900}"`: repeated unchanged. This is deliberate. A custom property that is a
       `var()` of another is resolved where it is declared, so an alias has
       to be declared again inside the theme scope to pick up that scope's
       values. That is also why number-fg, button-bg and number-bg, whose
       light and dark values are the same reference, appear in both blocks.
   A plain literal string ("#fafaf8") is a raw palette value: it is the same
   in every theme and is written once, in block 2.
   There is no sorting and no special case: tokens come out in the order
   they have in tokens.json.

4. `:root { ... }` holding, in this order:
   a. every "simple group": each top-level key of tokens.json other than
      name, version, meta, color and type whose value has a `tokens` list
      (today: spacing, radius, layout, drawing, object, material, lighting,
      camera, dynamics, render), in JSON key order, tokens in JSON order,
      `--<name>: <value>; /* <usage> */`.
      The custom-property name is the token name with `--` in front. The
      group name is never used as a prefix: the prefixes seen in the CSS
      (`--mat-`, `--light-`, `--view-`, `--dyn-`, `--render-`, `--space-`,
      `--radius-`, `--object-`) are already part of each token's name, and
      several groups do not match their prefix at all (material: mat-,
      lighting: light-, camera: view-; dynamics holds dyn-, motion- and
      ease-; layout holds bp-, fluid-, tracking- and unprefixed names).
   b. font families: `--font-<key>: <stack>;` from type.families, no comment.
   c. type shorthands: `--text-<style>: <weight> <size>/<line> var(--font-<family>);`
      with the style's usage as a comment. <family> is the `family` of the
      type group the style sits in. letter-spacing cannot go in a `font`
      shorthand, so it is only in the class (5).

5. One class per type style: `.<style> { font-family; font-size;
   line-height; font-weight; letter-spacing }`. letter-spacing is `0` when
   the style has no `letterSpacing`.

6. One `@font-face` per entry of type.fonts, `font-display: swap`, the
   `format()` taken from the file extension.

Forward compatibility (none of this changes today's output)
-----------------------------------------------------------
- New simple groups. Any new top-level key with a `tokens` list is emitted
  by rule 4a, at the position of its key in tokens.json, with no prefix
  added. Name the tokens as they should appear in CSS. Values may be
  strings or numbers. A `note` on the group is documentation and is not
  written to the CSS. The host that reads tokens.json allows twelve
  families and the file already has twelve, so in practice a new token
  joins an existing group: motion and easing live in `dynamics`, fluid
  sizes and trackings in `layout`.
- `fluid` on a type style. When a style has a non-empty `fluid` string
  the `--text-<style>` shorthand and the `.<style>` class use it for the
  font size instead of `fontSize`. The host wants plain lengths in type
  styles, so tokens.json does not use this field: fluid sizes are the
  `fluid-*` tokens in `layout`, set after the shorthand in the component.
- Removed tokens. Nothing is looked up by name, so deleting a token, a type
  style, a font file or a whole group simply drops its lines. An empty or
  missing group writes nothing. The one thing that is not tolerated is a
  reference left pointing at a removed colour token (see Checks).
- Unknown fields on a token or style (sample, note, anything a lane adds)
  are ignored.
- A third theme: add it to color.themes and give every themed token a value
  for it; it gets its own `[data-theme="<id>"]` block.

Checks (exit 2, nothing written)
--------------------------------
- A `{reference}` to a colour token that does not exist.
- A themed colour value with no entry for one of color.themes.
- Two tokens that would produce the same custom-property name. Colour
  tokens `text-primary`, `text-muted`... share the `--text-` namespace with
  the type shorthands `--text-<style>`, so a type style named `muted` or
  `primary` would silently overwrite a colour. This stops it.
- A themed `{light, dark}` value outside the colour group (not supported:
  only colour is themed).
- `*/` inside a usage string, which would close the CSS comment early.

Special cases
-------------
None by token name. Two fixed strings are not in tokens.json: the header
says "tokens.json" whatever the input file is called, and every @font-face
gets `font-display: swap`.

The published design-system artifact has its own compiler
---------------------------------------------------------
The 30West system is also published as a Design System artifact, whose page
can compile tokens.css itself. This script reproduces that output byte for
byte for everything in tokens.json today (checked against three commits and
against the artifact's own project/tokens.css). The two can part company on
the forward-compatible features above: the type's format notes, as read on
2026-12-07, list no `fluid` field on a type style and say "No motion
family". So after publishing a tokens.json that uses either, save the
artifact's project/tokens.css to disk and run

    python3 build_tokens.py tokens.json <saved copy> --check

If it reports a difference, the page has recompiled the file and dropped
something; components that read the dropped property will lose it there.
"""

import difflib
import json
import os
import re
import sys

RESERVED = ("name", "version", "meta", "color", "type")
REF = re.compile(r"\{([A-Za-z0-9_-]+)\}")
FONT_FORMATS = {
    ".woff2": "woff2",
    ".woff": "woff",
    ".ttf": "truetype",
    ".otf": "opentype",
}


class TokenError(Exception):
    pass


def num(value):
    """A JSON number or string as CSS text: 0.9 -> 0.9, 1 -> 1, 1.0 -> 1."""
    if isinstance(value, bool):
        raise TokenError("a boolean is not a token value")
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value)


def comment(usage, where):
    if not usage:
        return ""
    if "*/" in usage:
        raise TokenError('%s: usage contains "*/", which would close the CSS comment' % where)
    return " /* %s */" % usage


def is_literal(value):
    """A raw palette value: a plain string with no {reference} in it."""
    return isinstance(value, str) and not REF.search(value)


def build(data):
    out = []
    seen = {}

    def claim(prop, where):
        if prop in seen:
            raise TokenError(
                "%s and %s would both be written as %s" % (seen[prop], where, prop)
            )
        seen[prop] = where

    out.append("/* %s — generated from tokens.json */" % data.get("name", "tokens"))

    # ---- colour -----------------------------------------------------------
    color = data.get("color") or {}
    tokens = color.get("tokens") or []
    themes = [t["id"] for t in (color.get("themes") or [])] or ["light"]
    names = {t["name"] for t in tokens}

    def resolve(token, theme):
        value = token["value"]
        if isinstance(value, dict):
            if theme not in value:
                raise TokenError(
                    'color token "%s" has no value for theme "%s"' % (token["name"], theme)
                )
            value = value[theme]
        if not isinstance(value, str):
            raise TokenError('color token "%s": value must be a string' % token["name"])
        for ref in REF.findall(value):
            if ref not in names:
                raise TokenError(
                    'color token "%s" refers to {%s}, which is not a color token'
                    % (token["name"], ref)
                )
        return REF.sub(lambda m: "var(--%s)" % m.group(1), value)

    if tokens:
        out.append(':root, [data-theme="%s"] {' % themes[0])
        for t in tokens:
            claim("--" + t["name"], 'color token "%s"' % t["name"])
            out.append(
                "  --%s: %s;%s"
                % (t["name"], resolve(t, themes[0]), comment(t.get("usage"), t["name"]))
            )
        out.append("}")
        for theme in themes[1:]:
            out.append('[data-theme="%s"] {' % theme)
            for t in tokens:
                if is_literal(t["value"]):
                    continue
                out.append("  --%s: %s;" % (t["name"], resolve(t, theme)))
            out.append("}")

    # ---- :root: simple groups, font families, type shorthands -------------
    root = []
    for key, group in data.items():
        if key in RESERVED or not isinstance(group, dict):
            continue
        for t in group.get("tokens") or []:
            if isinstance(t["value"], dict):
                raise TokenError(
                    '%s token "%s" has a themed value; only color tokens can be themed'
                    % (key, t["name"])
                )
            claim("--" + t["name"], '%s token "%s"' % (key, t["name"]))
            root.append(
                "  --%s: %s;%s"
                % (t["name"], num(t["value"]), comment(t.get("usage"), t["name"]))
            )

    typ = data.get("type") or {}
    families = typ.get("families") or {}
    for key, stack in families.items():
        claim("--font-" + key, 'font family "%s"' % key)
        root.append("  --font-%s: %s;" % (key, stack))

    styles = []
    for group in typ.get("groups") or []:
        family = group["family"]
        if family not in families:
            raise TokenError(
                'type group "%s" uses family "%s", which is not in type.families'
                % (group.get("name", "?"), family)
            )
        for s in group.get("styles") or []:
            styles.append((family, s))

    for family, s in styles:
        size = s.get("fluid") or s["fontSize"]
        claim("--text-" + s["name"], 'type style "%s"' % s["name"])
        root.append(
            "  --text-%s: %s %s/%s var(--font-%s);%s"
            % (
                s["name"],
                num(s["fontWeight"]),
                size,
                num(s["lineHeight"]),
                family,
                comment(s.get("usage"), s["name"]),
            )
        )

    if root:
        out.append(":root {")
        out.extend(root)
        out.append("}")

    # ---- one class per type style -----------------------------------------
    for family, s in styles:
        out.append(".%s {" % s["name"])
        out.append("  font-family: var(--font-%s);" % family)
        out.append("  font-size: %s;" % (s.get("fluid") or s["fontSize"]))
        out.append("  line-height: %s;" % num(s["lineHeight"]))
        out.append("  font-weight: %s;" % num(s["fontWeight"]))
        out.append("  letter-spacing: %s;" % num(s.get("letterSpacing") or 0))
        out.append("}")

    # ---- @font-face -------------------------------------------------------
    for f in typ.get("fonts") or []:
        ext = os.path.splitext(f["file"])[1].lower()
        if ext not in FONT_FORMATS:
            raise TokenError('font file "%s": unknown extension' % f["file"])
        out.append("@font-face {")
        out.append('  font-family: "%s";' % f["family"])
        out.append('  src: url("%s") format("%s");' % (f["file"], FONT_FORMATS[ext]))
        out.append("  font-weight: %s;" % num(f.get("weight", 400)))
        out.append("  font-style: %s;" % f.get("style", "normal"))
        out.append("  font-display: swap;")
        out.append("}")

    return "\n".join(out) + "\n"


def main(argv):
    args = [a for a in argv[1:] if not a.startswith("--")]
    flags = [a for a in argv[1:] if a.startswith("--")]
    check = "--check" in flags
    if len(args) != 2 or any(f != "--check" for f in flags):
        sys.stderr.write(
            "usage: python3 build_tokens.py <tokens.json> <out.css> [--check]\n"
            "       <out.css> may be - to print to stdout\n"
        )
        return 2
    src, dst = args

    try:
        with open(src, encoding="utf-8") as fh:
            data = json.load(fh)
        css = build(data)
    except (TokenError, KeyError, TypeError, ValueError) as err:
        kind = "missing field " if isinstance(err, KeyError) else ""
        sys.stderr.write("build_tokens: %s: %s%s\n" % (src, kind, err))
        return 2

    if check:
        try:
            with open(dst, encoding="utf-8", newline="") as fh:
                current = fh.read()
        except FileNotFoundError:
            sys.stderr.write("build_tokens: %s does not exist\n" % dst)
            return 1
        if current == css:
            print("%s is up to date with %s" % (dst, src))
            return 0
        sys.stdout.writelines(
            difflib.unified_diff(
                current.splitlines(keepends=True),
                css.splitlines(keepends=True),
                fromfile=dst + " (on disk)",
                tofile=dst + " (generated)",
            )
        )
        sys.stderr.write(
            "build_tokens: %s is out of date. Run without --check to rewrite it.\n" % dst
        )
        return 1

    if dst == "-":
        sys.stdout.write(css)
        return 0
    with open(dst, "w", encoding="utf-8", newline="") as fh:
        fh.write(css)
    print("wrote %s (%d bytes) from %s" % (dst, len(css.encode("utf-8")), src))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
