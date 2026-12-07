# SiteChrome

The header and footer every page shares.

## Use it

- **Header:** the logo at 132px, three plain links and one primary button, "Talk to the office", which jumps to the ConversationBand. A skip link (`.w30-skip`) comes before it.
- **Footer:** the logo at 96px, the place, an email link, the bearing in mono, the theme toggle (the only pill in the system) and the copyright line.

## Don't

- Add a second button, a dropdown or social icons to the header.
- Let the header stick or shrink on scroll.

## What the consumer provides

Link targets, and the theme script: toggle `data-theme="dark"` on `<html>` and remember it in `localStorage` under `30west-theme`.
