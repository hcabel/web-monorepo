# Tasks

The new page is built beside the old one and replaces it in group 6, so `DEV` always has a working site.

The texts and pictures are ready in `mockup/`. Open `mockup/index.html` and `mockup/fr.html` before the first task.

## 1. Content

- [ ] 1.1 Add `vitest` and an Nx `test` target for `portfolio`, and verify that `nx test portfolio` runs one passing test.
- [ ] 1.2 Create `apps/portfolio/content/entries.ts` with its types, filled in English and French from `mockup/src/entries.json`. Verify that removing one French text makes the type check fail.
- [ ] 1.3 Add tests on the content: every entry has a few words, one main area and at most two others, every period is valid, at most ten projects are main, every contribution names a repository, and the three highlights have different main areas. Verify that `nx test portfolio` passes, and that marking an eleventh project as main makes it fail.
- [ ] 1.4 Add the five pictures of `mockup/img/`: ray tracer, HugoMeet, UnrealVsCodeHelper, FDF and terrain. Verify that each has a description in both languages, and that none names a real person other than Hugo.

## 2. Timeline

- [ ] 2.1 Write the functions that place periods on the axis, sort the entries and choose the side of the dates. Verify with tests on an ongoing entry, an entry with several periods, a year without a month, a two-day contribution and a bar that leaves no room on either side.
- [ ] 2.2 Set the colors, the dark theme and the two fonts, then render the three groups as HTML on a hidden route, following the mockup. Verify with scripts disabled that every line can be opened and read.
- [ ] 2.3 Add the first view, the choice between main and all projects, and the area filter, in HTML and CSS only. Verify the counts, that a filter also finds projects outside the first view, and that a group without a match disappears.
- [ ] 2.4 Add the narrow layout and the years that stay in view. Verify at 320, 375 and 768 px that nothing scrolls sideways.
- [ ] 2.5 Add the shaded period, "Close all" and the button at the end of the list. Verify with the mouse, the keyboard and a touch screen.
- [ ] 2.6 Set the visible outline and the names read by screen readers. Verify by going through the whole timeline with Tab and Enter.
- [ ] 2.7 Add a test page filled with sample entries: 40 projects and 15 years. Verify with an automated check, in both languages and from 320 to 1920 px, that no text overlaps another text or a bar, or leaves the axis.

## 3. Details

- [ ] 3.1 Render the details of every entry under its line, with its address. Verify that opening a hash opens its entry, that it also works for a project outside the first view, and that an unknown hash opens nothing.
- [ ] 3.2 Show the status, the links, the picture and "The code is private". Verify one entry of each status, and that no private repository is linked.

## 4. Highlights and stats

- [ ] 4.1 Replace the zeros in `stats.json` with `null` and let the API and its types pass `null` through. Verify with a test that a `null` value is left out of the page.
- [ ] 4.2 Build the highlights from the entries, with their pictures, public numbers and source links. Verify each number against its source page.
- [ ] 4.3 Build the open source section. Verify that every link opens the merged work.

## 5. Introduction, contact and languages

- [ ] 5.1 Add the introduction, the menu with its link to the other language, and the contact links. Verify that the introduction is under 60 words in both languages and fits the first screen at 375 px and 1440 px, and that each menu link brings its section on screen.
- [ ] 5.2 Keep the open entry when the language changes. Verify in both directions.

## 6. Replacing the old site

- [ ] 6.1 Move the new page to `/[locale]/landing` and add the redirects of the old project pages. Verify the six old addresses, the four external redirects and the hidden page.
- [ ] 6.2 Remove the 3D code and assets, `three`, `@types/three`, `stats.js` and the GitHub contributions request. Verify that `nx build portfolio` and `nx build hugomeet` pass without `NX_GITHUB_TOKEN`.
- [ ] 6.3 Update `apps/portfolio/README.md` with how to add an entry. Verify by adding and removing a test entry with only the README.
- [ ] 6.4 Once Hugo has made OpenVoxel public, verify without being signed in that its link opens and that the repository has a license. Until then, its details say "The code is private".

## 7. Whole-page check

- [ ] 7.1 Run a mobile Lighthouse test on the production build and verify that the largest element appears within 2.5 seconds.
- [ ] 7.2 Read the finished page against `content.md` and `content.fr.md`, and verify that no text claims more than they do. Hugo reads the French page himself and corrects what does not sound like him.
