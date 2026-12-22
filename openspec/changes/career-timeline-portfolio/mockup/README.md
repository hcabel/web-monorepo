# Mockup of the front page

Open `index.html` (English) or `fr.html` (French) in a browser. No server and no install are needed.

- `src/entries.json`: every text in both languages, with the periods, areas, links, picture descriptions and public numbers.
- `src/style.css` and `src/script.js`: the look and the behavior. The page also works without the script.
- `src/build.mjs`: writes the two pages. After a change, run `node src/build.mjs` from this folder.
- `img/`: the five pictures.

These parts are for the mockup only, and stay out of the site:

- The yellow bar at the top. It fills the timeline with 20 sample projects, up to 2031, to show that it stays readable.
- The `<template>` that holds this second timeline, and the end of `src/script.js` that switches to it.
- The link to Google Fonts. The site loads the same fonts with `next/font`.
- The `data-theme` rules of `src/style.css`. The site follows the system's light or dark setting.

The public numbers are those of 22 December 2026. The site reads them from `apps/caching-api`.

The link to OpenVoxel's code works once its repository is public.
