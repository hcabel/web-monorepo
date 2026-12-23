---
version: 1
slug: "app-timeline-locale-preview-page-tsx"
primary_target: "app/(timeline)/[locale]/preview/page.tsx"
related_targets: ["components/timeline/Timeline.tsx","components/timeline/timeline.css"]
---

# Surface brief — front page

**Scope.** The whole front page: masthead, timeline, highlights, open source, contact. Built at `/[locale]/preview` beside the old page; the swap to `/[locale]/landing` is its own migration step.

**Mode.** Persuade. A screener decides in under a minute, often on a phone; an engineer reads deeper after.

**Job.** Show the honest range of software Hugo has worked in, dated, at a glance — then let any entry be opened without leaving the page.

**Proof.** 24 dated entries (4 work, 16 projects, 4 ways of writing code). Public numbers each written with their source as the link. Three authored 3D scenes and five screenshots, all real.

**Constraints.** Next 14.2.0, static per locale, `en`/`fr` complete. JavaScript and WebGL are available; evidence still arrives before spectacle. Keyboard operable, areas written as words, 44px targets, reduced motion renders final states, every 3D element has a still that carries the same information.

## Direction contract

**THESIS:** The career is one wall chart read at a glance, and the range is a shape before it is a sentence. It refuses the portfolio that curates three projects and hides the rest, and it refuses the résumé's stacked list of rows.

**OWN-WORLD:** Near-white ground, near-black ink, deep per-area inks carrying white names, one blue for actions. Archivo throughout, display weight at the masthead and tabular figures on the axis. Hairline year columns. No cards, no container: full-bleed rules edge to edge.

**STORY:** The visitor sees eight years and four lanes at once, understands the breadth is real and dated, opens the work that interests them, sees it running, and writes to the address in the masthead.

**FIRST VIEWPORT:** `HUGO CABEL` at display scale with the year rule cutting through it; role, intro and "8 years writing software" beneath; the area filter; then the fixed year rail and four lanes — work on one row, school on one row, projects open, open source and how-I-write-code collapsed. Highlights begins at the fold.

**FORM:** Grounded candidate 3 of the safer-register hand, chosen by the user over the assigned direction in re-roll round 2. seed:c4cdcd99b71ece31

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

- MADO XR's internship end month is taken as Aug 2021 from "the first 6 months"; confirm.
- OpenVoxel ships a visibly-labelled placeholder until a real render exists.
- French copy is not yet reviewed by Hugo. Gates shipping, not building.
