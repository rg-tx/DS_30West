- `30west-wordmark.svg`: the 30\WEST wordmark for light grounds, 100px wide and up. The needle is the slash: tilted 30° west, a little taller than the letters, with a pivot hole at its centre. Fixed inks: letters and south half `#17181A`, north half of the needle `#D8432B`. Header 132px wide (112px on phones).
- `30west-wordmark-reversed.svg`: the same for black grounds. Letters and south half `#ECEAE4`, north half `#F0583D`.
- `30west-wordmark-small.svg`, `30west-wordmark-small-reversed.svg`: the small-size form, for anything under 100px wide (footers at 96px, report cards, email signatures). Same letters and spacing; the needle is exactly as tall as the letters and has no pivot, which would close up at that size.
- `favicon.svg`: the app icon, the needle alone on a `#111214` rounded square (radius 21 of 96).

All are outlines and need no font. The pivot is a real hole, so the mark sits on any ground. Inline the wordmark with class `k` on the letter and south-half paths and `a` on the north half, inside `.w30-mk`, to let it follow the theme.
