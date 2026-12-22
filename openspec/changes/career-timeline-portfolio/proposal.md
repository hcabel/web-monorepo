# Proposal

## Why

hugocabel.com shows a name, "Software Engineer" and three projects from 2020 to 2022. It says nothing about the jobs, the embedded work, the open source contributions or the Linux side, so a visitor cannot see how many areas of software I have worked in. The site should show that range honestly, on one page, with dates.

## What Changes

- Add a timeline as the main part of the front page. It has one line per entry on a shared year axis, in three groups: work and school, projects, and how I write code.
- Say on each line what the entry is, in a few words, with the areas it used most. Let visitors keep only one area.
- Open the description right under the line, with its links and a picture when there is one.
- Show the main projects first, ten at most. The others open with one click, so the first view stays short however many projects are added later.
- Show three highlighted projects under the timeline, each with a picture and numbers anyone can check, and then the open source contributions.
- Show how I write code as thin lines with dates: by hand, autocompletion, coding agents, then my own skills and harness. These lines and one sentence in the introduction are the only places that mention AI.
- Add a short introduction and a menu above the timeline, with a link to the other language, and contact links at the end.
- **BREAKING**: remove the 3D scenes, the scroll-driven project pages and the intro built from GitHub contributions. The addresses of the three old project pages redirect to the matching entry.
- Keep French and English, the cached project stats, and every existing redirect and hidden page.

## Capabilities

### New Capabilities

- `landing-page`: what the front page contains and in which order, the introduction, the contact links, both languages, and the addresses that must keep working.
- `career-timeline`: the three groups, the entries and their dates, what the first view shows, the area labels and filter, and how the timeline stays readable on small screens, with a keyboard and as it grows.
- `project-details`: what opens under a line, how unfinished or private projects are described, and how to link to one entry.
- `project-highlights`: which projects are highlighted, how their public numbers are shown, and how open source contributions are presented.

### Modified Capabilities

None. This is the repository's first change, and it has no existing specs.

## Impact

- **`apps/portfolio`**: `app/[locale]/landing` is rebuilt. The `3D/` folder, `public/3dScenes`, `public/SM_Scene.glb` and `public/draco` are removed.
- **`apps/caching-api`**: it keeps its routes. A stat that has never been fetched is reported as missing and no longer as `0`.
- **Dependencies**: `three`, `@types/three` and `stats.js` are removed, because only the portfolio uses them. `vitest` is added for the timeline logic.
- **Configuration**: the portfolio no longer needs `NX_GITHUB_TOKEN`.
- **Not affected**: `apps/hugomeet`, `apps/hugomeet-SS`, and the PM2 deployment.

## Choices

Confirmed by Hugo on 22 December 2026.

| Choice | Decision |
| --- | --- |
| Project gallery | The timeline and its area filter are the gallery, for the first version |
| Highlighted projects | UnrealVsCodeHelper, HugoMeet and the infinite terrain, the three with public numbers |
| OpenVoxel | It becomes public before the release, and its details link to the code |
| Private code | The keyboard firmware stays private. The keyboard appears, with "The code is private" in its details |
| School projects | The ray tracer and FDF, which both went beyond the 42 subject |
| Job title | "Software engineer", and "Ingénieur logiciel" in French |

## Where to find what

- `mockup/`: a working mockup of the whole front page, in both languages, with its source and pictures. Hugo approved it in English. Open `mockup/index.html` in a browser.
- `content.md`: every entry, date, text and public number, in English.
- `content.fr.md`: the French texts, which Hugo has not read yet.
- `design.md`, `specs/` and `tasks.md`: how it is built, what it must do, and in which order.
