# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring-process screeners doing a fast, often-mobile pass to decide whether to move Hugo forward. Secondary: engineers and technical peers (future teammates, interviewers, collaborators) who read deeper afterward to judge real skill and range. The page has to convince the fast screener in seconds and reward the slower technical read without contradicting itself.

## Product Purpose

A portfolio website at hugocabel.com — a living web page, not a resume and not a PDF — that shows the honest range of software Hugo has worked in: jobs, personal projects, open source, and how he writes code, on one dated axis. A visitor should see the real range and dates at a glance, go deeper on any entry without leaving the page, and come away able to say what Hugo is capable of. The page is itself a piece of work, and is expected to be interesting to look at.

## Positioning

Most engineer portfolios curate 3-5 polished projects and hide everything else. This page shows the complete, dated history first (every job, project, and open-source contribution on one axis, honestly dated to the month), and *then* surfaces a small curated selection of favorites for visitors who want the highlight reel. A competing portfolio can copy the curated-favorites section; it cannot copy the complete, honestly-dated log underneath it without doing the same bookkeeping.

Two things carry that further. Projects are shown rather than described: where a real artifact exists, the visitor sees the thing running instead of reading a sentence about it. And the site's own craft is evidence — a graphics and systems engineer's portfolio that is itself well made says something a list of job titles cannot.

## Operating Context

Evaluated during a hiring process: a first, fast pass (often on a phone, limited attention) followed by a possible slower technical read. No login, no multi-step flow — a visitor arrives, scans, optionally opens entries, optionally switches language, optionally leaves via a contact link.

## Capabilities and Constraints

- Next.js 14 (app router), TypeScript, statically generated per locale (`en`, `fr`), rebuilt daily. Upgrading past 14.2.0 is explicitly out of scope for this work.
- Content (work entries, projects, ways of writing code) lives in one typed file, `content/entries.ts`, with `en`/`fr` text per entry; this is the only source of truth the timeline, details, and highlights all read from.
- Public project stats (installs, views, stars) are served by the existing `apps/caching-api`, cached from a daily cron job. A stat that has never been fetched must show as absent, not `0`.
- No CMS, no admin UI, no automatic import from GitHub or any API — every fact is typed by hand because jobs and private repos have no API to read from.
- French and English are both required for every piece of copy; a visitor switching language keeps the same open entry.
- Existing external redirects and hidden pages must keep working after this change; three old project-page addresses redirect to the matching timeline entry.
- JavaScript and WebGL are available and expected. The page may use real motion and real 3D where they help a visitor understand the work. This replaces the earlier scriptless requirement.
- Evidence must arrive before spectacle: the timeline and all its entries are readable almost immediately on a mid-range phone, and heavy media loads lazily and only on devices that can carry it. Ambition never delays the evidence.
- Authored 3D scenes already exist in `apps/portfolio/public/3dScenes/` for the infinite terrain, HugoMeet, and UnrealVsCodeHelper, plus `public/SM_Scene.glb` (around 680 KB in total). They are an asset to reuse, not dead weight to delete. `public/draco/` is oversized and only its decoder is needed at runtime.

## Brand Commitments

Name: Hugo Cabel. Role: "Software engineer" (English) / "Ingénieur logiciel" (French) — not a title he does not currently hold. AI is mentioned in at most one sentence in the introduction, plus the dated "how I write code" lines; nowhere else.

The page is never an imitation of a physical object or of a developer tool. It does not dress itself as a scoreboard, a console, a terminal, or an IDE.

## Evidence on Hand

- `openspec/changes/career-timeline-portfolio/proposal.md` and `design.md`: the rationale and UX decisions for this rebuild. Both predate the redesign and several of their visual decisions no longer hold.
- `openspec/changes/career-timeline-portfolio/content.md` / `content.fr.md`: every real entry, date, and public number, in both languages (French not yet reviewed by Hugo).
- `openspec/changes/career-timeline-portfolio/mockup/`: a working HTML/CSS/JS mockup of the full page. Superseded as a visual reference; still accurate as a content and behavior reference.
- `apps/portfolio/content/entries.ts` / `entries.spec.ts`: the in-progress typed content implementation.
- Real project screenshots in `mockup/img/` (UnrealVsCodeHelper, HugoMeet, ray tracer, infinite terrain, FDF) usable as real evidence, not placeholders.
- Authored 3D scenes in `public/3dScenes/` for the terrain, HugoMeet, and UnrealVsCodeHelper. OpenVoxel has a public C++ repository but no visual asset yet.
- Real, sourced public numbers per highlighted project (e.g. "12,975 installs on the VS Code Marketplace", "93,715 views on YouTube") — always written with a link to their source.

## Product Principles

1. Honest range over curation: the complete, dated history is the main event; a curated highlight selection is a secondary, clearly-labeled view on top of it, never a replacement for it.
2. Every claim is dated and every number is sourced and linked — nothing reads as inflated or unverifiable.
3. One typed content file is the single source of truth; the timeline, the entry details, and the highlights can never disagree because they read the same entries.
4. Show the work, do not describe it. Where a real artifact exists — a scene, a recording, a running interface — the visitor sees it. Words are the fallback, not the default.
5. The page must keep working as the list grows for a decade, and must stay readable and operable on a mid-range phone with the heavy media still loading.
6. AI is a fact stated once, thinly, at the end of the "how I write code" lines — never the page's subject.

## Accessibility & Inclusion

Every timeline lane, entry and filter must be operable by keyboard and announced correctly by a screen reader (name, short description, areas, period). Area is always written as a word, never color-only. Touch targets at least 44px. The page is light only — it is read in daylight, in under a minute — so contrast is checked against that one palette.

Motion and 3D are additive and never load-bearing: `prefers-reduced-motion` renders final states immediately, and every 3D element has a still image that carries the same information when WebGL is unavailable, fails, or loses context.
