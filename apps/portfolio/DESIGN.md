# Design

The front page is one wall chart, read at a glance. The range is a shape before
it is a sentence. It refuses the portfolio that curates three projects and hides
the rest, and it refuses the resume's stacked list of rows.

Built at `app/(timeline)/[locale]/preview`. `components/timeline/timeline.css`
is the whole stylesheet; `lib/timeline.ts` decides every placement before the
page is sent.

## Ground and ink

| Token | Value | Where |
| --- | --- | --- |
| `--bg` | `#f6f5f2` | the page |
| `--ink` | `#14161b` | text, the axis rule, chosen chips |
| `--muted` | `#5b6069` | the few words after a name, intro, periods |
| `--faint` | `#8a8f98` | lane counts, the axis label |
| `--line` | `#e2e0da` | row rules, year columns |
| `--edge` | `#c6c3ba` | control borders, the rule behind the name |
| `--soft` | `#edebe5` | an open line, the frame of a picture |
| `--link` | `#1f5699` | links, the contact button, focus |

Light only. The scene decides it: a screener reads this on a phone or a laptop,
in daylight, for under a minute. There is no dark rendition to keep in step.

## Areas

One deep ink per area, each carrying white names at 13px semibold. Every one
clears 4.5:1 against white, and the area is always written as a word as well, so
no meaning rests on colour alone.

`--games #1f6f56` · `--systems #5b45a0` · `--tools #a35418` · `--web #1f5699` ·
`--embedded #94306a` · `--linux #4e6b1f` · `--code-bar #8a8f98`

## Type

Archivo, one face at 400/600/700/900, self-hosted through `next/font`, with
`font-variant-numeric: tabular-nums` on the body so the axis and the public
numbers line up.

- Name: `900`, `clamp(2.5rem, 13.1vw, 12rem)`, `-0.056em`, uppercase, the first
  year rule running behind the letters.
- Lane and section names: `700`, `0.6875rem`, `0.12em`, uppercase.
- A name on a bar: `600`, `0.8125rem`. The few words after it: `0.75rem`.
- A period on the axis: `0.6875rem`.

## The wall

The axis spans the page; only a 150px column of lane names sits to its left.
`--months` carries the length of the axis to the stylesheet, which turns every
month into a percentage, so a new entry moves nothing sideways.

**A name rides its own bar.** A bar long enough carries the name and the few
words after it; a shorter one carries the name alone and hands the words to the
margin; a bar too short for either hands the whole label to whichever side has
more room. `labelPlace` decides it when the page is built, from the length of
the text and the narrowest axis, so nothing is measured in the browser and a
French name a third longer still lands.

**Lanes pack.** Work, school, open source and the ways of writing code each hold
several entries on one line. `packed` steps an entry down only where it would
collide, so three jobs that follow one another stay on one row and four ways of
writing code that all run at once get four. A lane writes the name and nothing
else; its few words and its period are in the panel, and are read out either
way. Projects keep one line each.

**Marks, not hues.** A bar that is still going runs to the end of the axis. A
year without a month fades over it. A single contribution is a hollow point. An
internship is the same bar, hatched, with the name starting after the hatching.
A run picked up again is several bars joined by a thin line, never one bar
claiming work that did not happen.

Below 900px no bar can hold a name, so a line goes back to text with its bar
underneath. The order, the words and the behaviour are the same.

## Controls

Borders `1px var(--edge)`, radius `3px`, chosen state is `--ink` filled. The
area filter and the choice between main and all projects are radio inputs styled
with `:has()`, so both work before any script runs. Focus is `2px var(--link)`
at `2px` offset; on a lane the ring is drawn on the bar, because the summary
covers the whole axis and lets the pointer through everywhere else.

On a coarse pointer at wide sizes a lane line grows from 28px to 44px.

## Motion

One rule: nothing moves that was not asked to move. The shaded band under a
hovered entry eases over `0.18s`, a bar and its name lift `1.12` brightness
under the pointer over `0.14s`, and projects added to the view flash once. A
model turns at `0.16rad/s` with damped pointer parallax.
`prefers-reduced-motion: reduce` stops the turn and the transitions and renders
the final state.

## Showing the work

Each project's picture is in the HTML and carries the information. Three of them
also have a model in `public/3dScenes/`: a button loads three.js only when asked
and only where WebGL works, lays one unlit atlas over every mesh, frames the
camera on the bounding box, stops when scrolled away or the tab is hidden, and
gives back every geometry, material, texture and the renderer on close. A lost
context or a failed load falls back to the picture.

A project with no picture yet keeps a dashed frame that says so, rather than
borrowing one.

## Numbers

A public number is always written with the place it comes from, and that place
is the link. A number that has never been fetched is left out: a zero would read
as a real number that nobody can check.
