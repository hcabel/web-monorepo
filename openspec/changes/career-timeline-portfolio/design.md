# Design

## Context

See `proposal.md` for the motivation. What shapes the approach:

- **Next.js 14 with the app directory.** Pages are generated ahead of time for `en` and `fr` and rebuilt once a day. `middleware.ts` picks the language and `next.config.js` holds the redirects.
- **The stats already have a cache.** A Python script run by cron writes `apps/caching-api/data/stats.json`, and an Express API serves it by project name.
- **The current site is built around Three.js.** Its README already calls the 3D part a "bad idea" for a site that was meant to be fast.
- **Most of the content cannot be fetched.** Jobs, private repositories and the ways of writing code exist in no API.
- **Uneven dates.** The axis covers 2019 to today. 2022 to 2024 is crowded, and some contributions lasted two days.
- **It will keep growing.** The page starts with 4 work entries, 16 projects and 4 ways of writing code, and gains a few projects every year. The timeline is already its densest part.
- **A working mockup of the whole page exists.** `mockup/index.html` and `mockup/fr.html` set the look and the behavior described here. They are plain HTML, CSS and a short script, without a framework.
- **No tests exist in this repository yet.**

## Goals / Non-Goals

**Goals:**

- Adding a project later means adding one entry in one file, without touching the layout.
- The first view keeps the same length in five years, and the full list stays readable with 40 projects.
- The timeline, the details and the highlights read the same entries, so they cannot disagree.
- The page works as plain HTML. Scripts only add comfort.

**Non-Goals:**

- An admin page, a CMS, a blog or an automatic import from GitHub.
- Upgrading Next.js. 14.2.0 is behind on patches, but that deserves its own change.

## Decisions

### A normal page, with the look of the resume

The portfolio should look normal and well made, a bit interesting and never weird. The interesting part is the timeline. Everything around it stays plain: a charcoal band, a white page, teal accents, League Spartan for the headings and Lato for the text, like his resume. No scroll effect, no animated introduction, and no theme borrowed from one project.

Colors and sizes are the ones of `mockup/src/style.css`, with its dark theme for people whose system asks for it. The two fonts load with `next/font`, so the page sends no request to Google.

### One typed content file for every entry

`mockup/src/entries.json` already holds every text in this form, except that its highlights and contributions are separate lists. `apps/portfolio/content/entries.ts` holds the work entries, the projects and the ways of writing code. Every text is an object with `en` and `fr`, so a missing translation fails the type check. A word that is the same in both languages can stay a plain string. Highlights are entries with a `highlight` field and main projects are entries with a `main` field, not second lists.

*Alternatives considered.* Reading dates and languages from the GitHub API would save typing, but it misses the jobs and the private projects, and commit dates are not always project dates. Markdown files suit long articles, and these texts are two or three sentences.

### One line per entry, on a shared year axis

Every entry is a line of a list: its name, a few words that say what it is, its areas, then a bar placed on the axis in percent. The newest entry comes first. Without the bars, the page is still a complete list.

A new project adds one line and moves nothing sideways, so nothing can overlap and no layout has to be computed.

*Alternatives considered.* Packing several entries on each line is denser, but their names collide as soon as short projects cluster, as they do from 2022 to 2024, and each new project can push the others around. A vertical time scale leaves long empty stretches. A timeline library brings its own look and a lot of script for a list of bars.

### The first view is capped, the rest is one click away

Projects marked `main` show first, ten at most, and a test on the content enforces the limit. A choice beside the heading, "Main 9" or "All 16", switches in place, and a button at the end of the list repeats it for people who scrolled past. All projects stay in one order, so the added ones appear at their date.

*Alternatives considered.* Folding by year hides the projects a visitor should see first. "Load more" pages break the order and the comparison.

### The filter hides lines

Choosing an area keeps only its entries, including the ones the first view leaves out, and shows how many remain. A group without any match disappears. The choice is a set of radio buttons and the hiding is CSS, so it works without scripts.

*Alternative considered.* Fading the other lines keeps their place, but a list of 40 lines stays 40 lines long.

### Details open in place

Each line is a native `<details>` element and its description opens right under it. The browser then provides the keyboard, the announcements and the search in the page. Several lines can be open, because people compare projects. "Close all" appears beside the years once two are open.

*Alternatives considered.* One panel under the timeline puts the text far from the line, and a longer list makes that worse. Allowing a single open line closes what the visitor was reading and makes the page jump.

### The dates sit next to the bar

The period is written after the bar when it fits there, otherwise before it, otherwise above it. The choice is made when the page is built, from the length of the text and the narrowest axis. A bar that runs from the first years to today has room on neither side, and more of them will exist every year. French periods can be a third longer than English ones, so a period above its bar ends with the axis when it would leave it.

### An entry has a list of periods

Most entries have one. The keyboard, Bofus and the site were picked up again after breaks, and one long bar would claim work that did not happen. Each period is a bar, and a thin line joins them. "Still online" is part of the written period, so a released project does not need an open end date.

### Unknown months look unknown

A date can be a year alone. A bar for a whole unknown year is paler, and a bar that ends in an unknown month fades over that year. The written period says the year and nothing more.

### Short entries become points

A bar never gets narrower than 12 px, so a two-day contribution is a point. Contributions are hollow points, and their period says "open source".

### The same months are marked on every line

Pointing at a line, focusing it or opening it shades its months across the whole axis. A visitor sees which job and which way of writing code it overlaps. Without scripts the axis and its year lines still allow the comparison.

### Phones keep the same lines

Under 980 px the bar moves below the text and takes the whole width. The years stay at the top of the screen on every device. The order, the texts and the behavior are the same, so there is one layout to maintain.

*Alternative considered.* Letting the axis scroll sideways keeps the picture but hides most of the career behind a gesture people miss.

### Areas are words first

Six colors cannot all be told apart by a color-blind visitor, whatever the palette. The area is always written, and the color only helps to scan. The light and dark palettes of the mockup were checked for contrast and for the neighbors in the area list.

### The open entry lives in the address hash

`/en/landing#openvoxel` opens OpenVoxel, and shows all projects if it is not a main one. Every description is already in the HTML, so the hash works without a server call.

*Alternative considered.* One page per project gives each its own search result and link preview. It also duplicates the timeline on every page for texts of three sentences. If a project grows into a full article, it can get a page then.

### Old project pages redirect in `next.config.js`

Three permanent redirects per language, next to the existing ones, each pointing to the matching hash.

### Highlights show what can be checked

The three highlights are not equal: one has 12,975 installs, another 1,935 video views. The project with the strongest numbers comes first, with a larger picture. The other two share a row under it.

Each number is written with its source, and the source is the link: "93,715 views on YouTube". The visitor sees where it comes from and can open the project from there. The details in the timeline read the same numbers.

*Alternatives considered.* Three equal cards hide that difference. Making a highlight jump back to its line in the timeline sends the visitor up the page to read almost the same text.

### A menu above the introduction

The timeline is about 1,350 px high on a laptop and more than 2,200 px on a phone, so a visitor in a hurry could leave before the highlights. Four links at the top name the sections and lead to them. A fifth one opens the same page in the other language, with the same entry open. On a phone it shortens to "FR" or "EN", so the menu stays on one line.

### Missing stats are absent, not zero

`stats.json` starts with zeros that the site shows as real numbers until the script has run. The committed file changes to `null` values, the API passes them through, and the portfolio leaves out what is `null`. A failed update already keeps the previous value.

### Contributions have no live numbers

They are plain lines, because a picture would give a one-line fix too much weight. "11 merged changes" links to the list on GitHub, and is written in the content file because it no longer changes.

## Risks / Trade-offs

- **The list gets longer every year.** → The first view is capped, the filter shortens the rest, and the years stay in view. The mockup was tested with 44 projects over 15 years.
- **The axis gets denser every year.** → On a 1280 px wide screen a year takes 74 px today and 46 px in 2031. Year labels are left out before they touch. If the axis passes 20 years, the oldest years can share one step.
- **The first view hides seven projects.** → The heading shows both counts, and the end of the list says how many more there are.
- **The highlights are all from 2020 to 2022.** → They are the only personal projects with public numbers today. OpenVoxel becomes public before the release, and can replace one of them once it has numbers of its own.
- **The AI lines could take over the page.** → They come last, are the thinnest and have no areas.
- **A hash gives every entry the same link preview.** → Accepted, see above.
- **Removing the 3D scenes loses work.** → It stays in Git history, and a render of the terrain model becomes its picture.

## Migration Plan

1. Build the new page beside the old one, at an address that nothing links to.
2. Move it to `/[locale]/landing`, add the redirects and remove the old code in one step.
3. Merge to `DEV`, check it there, then `PROD`. Rollback is redeploying the previous `PROD` commit.

## Open Questions

Only Hugo can answer these. They change the content file, not the approach:

- Which license OpenVoxel gets, and whether its Rust version, which has its own repository, becomes public too. If it does, the details link to both.
- Whether the French texts sound like him.
- Whether the code of the infinite terrain goes online. Until then its details have no link to code.
