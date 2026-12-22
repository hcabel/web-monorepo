/**
 * Reads the timeline in a real browser and fails if any text has started to
 * overlap another text or a bar, if a date has left the axis, or if two year
 * labels have come to touch.
 *
 * Run the site first, then:
 *   nx run portfolio:check-layout
 *   node apps/portfolio/tools/check-layout.mjs http://localhost:4200
 *
 * The test page it reads, `/<locale>/preview/sample`, holds forty projects
 * over fifteen years, which is as far as the timeline has to stay readable.
 */
import { openBrowser } from "./browser.mjs";

const site = (process.argv[2] ?? "http://localhost:4200").replace(/\/$/, "");
const widths = [320, 360, 375, 414, 540, 640, 768, 900, 980, 1024, 1180, 1280, 1440, 1600, 1920];
// The test page by default; CHECK_PAGES points the same checks at the real one.
const pages = (process.env.CHECK_PAGES ?? "/en/preview/sample,/fr/preview/sample")
	.split(",")
	.map((page) => page.trim())
	.filter(Boolean);

/** Everything the page is measured for, in one go, inside the browser. */
const MEASURE = `
	const NEAR = 0.5;
	const box = (r) => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
	const hits = (a, b) =>
		a.right > b.left + NEAR && b.right > a.left + NEAR &&
		a.bottom > b.top + NEAR && b.bottom > a.top + NEAR;

	const timeline = document.querySelector('.tl');
	if (!timeline) return { error: 'no timeline on the page' };

	// A closed <details> is not painted, but the browser keeps the boxes its
	// contents had, so they have to be left out by hand.
	const shut = (el) => {
		const details = el.closest('details');
		return details && !details.open && !el.closest('summary');
	};

	// Every run of text the reader can actually see, as the glyphs sit.
	const texts = [];
	const walk = document.createTreeWalker(timeline, NodeFilter.SHOW_TEXT);
	for (let node = walk.nextNode(); node; node = walk.nextNode()) {
		if (!node.nodeValue.trim()) continue;
		const parent = node.parentElement;
		if (!parent || parent.closest('.sr, style, script')) continue;
		if (parent.tagName === 'STYLE' || parent.tagName === 'SCRIPT') continue;
		if (shut(parent)) continue;
		const style = getComputedStyle(parent);
		if (style.visibility === 'hidden' || style.display === 'none') continue;
		const range = document.createRange();
		range.selectNodeContents(node);
		const owner = parent.closest('.row, .grouphead, .filter, .axis, .tl') ?? timeline;
		for (const rect of range.getClientRects()) {
			if (rect.width < 0.5 || rect.height < 0.5) continue;
			texts.push({
				...box(rect),
				what: node.nodeValue.trim().slice(0, 34),
				where: parent.className || parent.tagName.toLowerCase(),
				node: texts.length,
				owner: owner === timeline ? 'tl' : (owner.querySelector('.name')?.textContent ?? owner.className).trim().slice(0, 24),
				id: parent.className,
			});
		}
		range.detach?.();
	}
	// Two runs that belong to the same text node simply wrapped onto two lines.
	let n = -1, last = null;
	for (const t of texts) { if (t.what !== last) { n++; last = t.what; } t.group = t.where + '|' + t.what; }

	const bars = [...timeline.querySelectorAll('.bar, .link')]
		.filter((el) => el.getClientRects().length)
		.map((el) => ({ ...box(el.getBoundingClientRect()), row: el.closest('.row')?.querySelector('.name')?.textContent.trim().slice(0, 24) ?? '' }));

	const overlaps = [];
	for (let i = 0; i < texts.length; i++) {
		for (let j = i + 1; j < texts.length; j++) {
			if (texts[i].group === texts[j].group) continue;
			if (hits(texts[i], texts[j])) {
				overlaps.push('text "' + texts[i].what + '" (' + texts[i].owner + ') over text "' + texts[j].what + '" (' + texts[j].owner + ')');
			}
		}
	}
	for (const text of texts) {
		for (const bar of bars) {
			if (hits(text, bar)) overlaps.push('text "' + text.what + '" (' + text.owner + ') over a bar of ' + bar.row);
		}
	}

	// The dates must stay on the axis, where the axis is drawn. The ways of
	// writing code keep theirs in the text column instead, beside the names.
	const guides = timeline.querySelector('.guides');
	const axis = guides && getComputedStyle(guides).display !== 'none' ? guides.getBoundingClientRect() : null;
	const offAxis = [];
	if (axis) {
		for (const when of timeline.querySelectorAll('.row:not(.code .row) .when')) {
			if (!when.getClientRects().length) continue;
			const rect = when.getBoundingClientRect();
			if (rect.left < axis.left - NEAR || rect.right > axis.right + NEAR) {
				offAxis.push('"' + when.textContent.trim() + '" runs from ' + rect.left.toFixed(0) + ' to ' + rect.right.toFixed(0) + ', axis is ' + axis.left.toFixed(0) + ' to ' + axis.right.toFixed(0));
			}
		}
	}

	// No year label may touch the next one.
	const years = [...timeline.querySelectorAll('.years span')]
		.filter((el) => el.getClientRects().length)
		.map((el) => ({ ...box(el.getBoundingClientRect()), year: el.textContent.trim() }));
	const touching = [];
	for (let i = 1; i < years.length; i++) {
		if (years[i].left < years[i - 1].right + NEAR) {
			touching.push(years[i - 1].year + ' touches ' + years[i].year);
		}
	}

	return {
		texts: texts.length,
		bars: bars.length,
		rows: timeline.querySelectorAll('.row').length,
		shown: [...timeline.querySelectorAll('.row')].filter((r) => r.getClientRects().length).length,
		years: years.length,
		sideways: document.documentElement.scrollWidth > document.documentElement.clientWidth,
		overlaps: [...new Set(overlaps)].slice(0, 6),
		offAxis: offAxis.slice(0, 6),
		touching: touching.slice(0, 6),
	};
`;

const browser = await openBrowser();
let bad = 0;

for (const page of pages) {
	for (const showAll of [false, true]) {
		for (const width of widths) {
			await browser.at(width, 2000);
			await browser.go(site + page);
			if (showAll) {
				await browser.run(`
					const all = document.querySelector('#show-all');
					if (all) { all.checked = true; all.dispatchEvent(new Event('change', { bubbles: true })); }
					await new Promise((r) => setTimeout(r, 80));
					return 1;
				`);
			}
			const seen = await browser.run(MEASURE);
			const faults = [
				...seen.overlaps,
				...seen.offAxis.map((x) => "off the axis: " + x),
				...seen.touching.map((x) => "year labels touch: " + x),
				...(seen.sideways ? ["the page scrolls sideways"] : []),
			];
			const where = `${page.slice(1, 3)} ${showAll ? "all " : "main"} ${String(width).padStart(4)}px`;
			if (faults.length) {
				bad++;
				console.log(`FAIL  ${where}  ${seen.shown}/${seen.rows} lines`);
				for (const fault of faults) console.log(`        ${fault}`);
			} else {
				console.log(
					`  ok  ${where}  ${seen.shown}/${seen.rows} lines, ${seen.texts} texts, ${seen.bars} bars, ${seen.years} years`
				);
			}
		}
	}
}

await browser.close();
if (bad) {
	console.log(`\n${bad} of ${pages.length * 2 * widths.length} layouts have a problem`);
	process.exit(1);
}
console.log(
	`\nno text overlaps another text or a bar, and none leaves the axis, across ${pages.length * 2 * widths.length} layouts`
);
