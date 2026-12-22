import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(path.join(here, f), 'utf8');
const source = JSON.parse(read('entries.json'));

// Texts are written as { en, fr }, or as a plain string when both languages use the same one.
const inLanguage = (value, lang) => {
	if (Array.isArray(value)) return value.map((v) => inLanguage(v, lang));
	if (!value || typeof value !== 'object') return value;
	if ('en' in value) return value[lang];
	return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inLanguage(v, lang)]));
};
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, k) => values[k]);

function build(lang) {
	const other = lang === 'en' ? 'fr' : 'en';
	const data = inLanguage(source, lang);
	const { ui } = data;

	const month = (s) => { const [y, m = 1] = s.split('-').map(Number); return (y - data.firstYear) * 12 + m - 1; };
	const lastMonth = (s) => (s.includes('-') ? month(s) + 1 : month(s) + 12);
	const areaNames = data.areas;
	const html = (s) => s.replace(/&(?!\w+;)/g, '&amp;');
	const attr = (s) => html(s).replace(/"/g, '&quot;');
	// Entries that end last come first. An end without a month counts from January.
	const newestFirst = (a, b) => b.order - a.order || b.s - a.s;

	const picture = ([file, alt]) => {
		const buf = readFileSync(path.join(here, '../img', file));
		// Lossy WebP: width and height sit at bytes 26 and 28.
		const [w, h] = [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
		return `<img class="shot" src="img/${file}" width="${w}" height="${h}" alt="${attr(alt)}" loading="lazy">`;
	};

	const number = (n) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US');
	const statLine = (stats = []) => stats.map((s) => `${number(s.n)} ${s.kind}`).join(', ');
	// "views on {YouTube}" becomes a sentence whose source is a link.
	const statLabel = ({ label, urls }) => {
		let i = 0;
		return html(label).replace(/\{(.+?)\}/g, (_, t) => `<a href="${attr(urls[i++])}" target="_blank" rel="noopener">${t}</a>`);
	};

	function place(entry, months) {
		const bars = entry.periods.map(([a, b]) => {
			const yearOnly = b && !b.includes('-');
			return {
				a: month(a), b: b ? lastMonth(b) : months,
				look: [!b && 'now', yearOnly && (a === b ? 'vague' : 'fades'), entry.oss && 'oss'].filter(Boolean).join(' '),
				order: !b ? months : yearOnly ? month(b) : lastMonth(b),
			};
		});
		return {
			...entry, bars, s: Math.min(...bars.map((b) => b.a)), e: Math.max(...bars.map((b) => b.b)),
			order: Math.max(...bars.map((b) => b.order)),
		};
	}

	// The dates go after the bar, before it, or above it when neither side has room.
	// Above the bar, they start where it starts, or end with the axis when they are too long for that.
	const narrowest = 452; // px, the chart's width where the wide layout starts
	function sideOf({ s, e, when }, months) {
		const need = when.length * 6.6 + 14;
		if ((1 - e / months) * narrowest >= need) return 'after';
		if ((s / months) * narrowest >= need) return 'before';
		return (1 - s / months) * narrowest >= need ? 'above' : 'above end';
	}

	function row(entry, { months, color, main }) {
		const { bars, s, e, areas = [] } = entry;
		const c = color ?? `var(--${areas[0]})`;
		const side = areas.length ? ` ${sideOf(entry, months)}` : '';
		const drawn = [
			bars.length > 1 ? `<i class="link" style="--a:${s};--b:${e}"></i>` : '',
			...bars.map((b) => `<i class="${`bar ${b.look}`.trim()}" style="--a:${b.a};--b:${b.b}"></i>`),
		].join('');
		const facts = [entry.status, statLine(entry.stats), entry.code === 'private' ? ui.private : '']
			.filter(Boolean).map((f) => `${f}.`).join(' ');
		const links = (entry.links ?? []).map(([t, u]) => `<a href="${attr(u)}" target="_blank" rel="noopener">${html(t)}</a>`).join(' ');
		return `
				<li class="row${main && !entry.main ? ' minor' : ''}" data-areas="${areas.join(' ')}" style="--s:${s};--e:${e};--l:${Math.max(...bars.map((b) => b.a))};--c:${c}">
					<details>
						<summary><span class="line">
							<svg class="chev" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l5 5-5 5"/></svg>
							<span class="name">${html(entry.name)}${entry.role ? ` <span class="role">${html(entry.role)}</span>` : ''}</span>
							<span class="meta">${areas.length ? `<span class="areas"><i class="sw" style="--c:var(--${areas[0]})"></i><span>${html(areaNames[areas[0]])}${areas.length > 1 ? `<span class="also">, ${html(areas.slice(1).map((a) => areaNames[a]).join(', '))}</span>` : ''}</span></span>` : ''}
								<span class="when${side}">${html(entry.when)}</span></span>
							<span class="track" aria-hidden="true">${drawn}</span>
						</span></summary>
						<div class="panel" id="${entry.id}">
							<div class="words">
								<p>${html(entry.text)}</p>${facts ? `\n              <p class="facts">${html(facts)}</p>` : ''}${links ? `\n              <p class="links">${links}</p>` : ''}
							</div>${entry.pic ? `\n            ${picture(entry.pic)}` : ''}
						</div>
					</details>
				</li>`;
	}

	function timeline({ work, projects, code, endYear, endMonth }) {
		const months = (endYear - data.firstYear) * 12 + endMonth;
		const all = (list) => list.map((e) => place(e, months)).sort(newestFirst);
		const jobs = all(work), made = all(projects);
		const phases = code.map((e) => place(e, months));
		const years = Array.from({ length: endYear - data.firstYear + 1 }, (_, i) => i);
		const has = (list, a) => list.filter((e) => e.areas.includes(a)).length;
		const keys = Object.keys(areaNames);
		const chips = keys.map((a) => `
				<input class="sr" type="radio" name="area" id="area-${a}" value="${a}"><label for="area-${a}"><i class="sw" style="--c:var(--${a})"></i>${html(areaNames[a])} <span class="n">${has(jobs, a) + has(made, a)}</span></label>`).join('');
		const empty = (list) => keys.filter((a) => !has(list, a)).join(' ');
		const mainCount = made.filter((e) => e.main).length;
		return `
			<h2 id="tl-title">${ui.timeline}</h2>
			<p class="hint">${ui.timelineHint}</p>
			<fieldset class="filter">
				<legend class="sr">${ui.pickArea}</legend>
				<input class="sr" type="radio" name="area" id="area-all" value="all" checked><label for="area-all">${ui.allAreas}</label>${chips}
			</fieldset>
			<div class="chart" style="--months:${months}">
				<div class="axis"><button class="closeall" type="button">${ui.closeAll}</button><div class="years n${years.length}" aria-hidden="true">${years.map((y) => `<span style="--m:${y * 12}">${data.firstYear + y}</span>`).join('')}</div></div>
				<div class="guides"></div>
				<div class="band" hidden></div>
				<section class="group work" data-empty="${empty(jobs)}" aria-labelledby="g-work">
					<div class="grouphead"><h3 id="g-work">${ui.work}</h3></div>
					<ul class="rows">${jobs.map((e) => row(e, { months, color: 'var(--job-bar)' })).join('')}
					</ul>
				</section>
				<section class="group projects" data-empty="${empty(made)}" aria-labelledby="g-projects">
					<div class="grouphead"><h3 id="g-projects">${ui.projects}</h3>
						<fieldset class="pick"><legend class="sr">${ui.pickProjects}</legend>
							<input class="sr" type="radio" name="show" id="show-main" checked><label for="show-main">${fill(ui.main, { n: mainCount })}</label>
							<input class="sr" type="radio" name="show" id="show-all"><label for="show-all">${fill(ui.all, { n: made.length })}</label>
						</fieldset>
						<span class="count" role="status" data-text="${attr(ui.count)}"></span>
					</div>
					<ul class="rows">${made.map((e) => row(e, { months, main: true })).join('')}
					</ul>
					<button class="more" type="button" hidden data-more="${attr(ui.showMore)}" data-less="${attr(ui.showMain)}"></button>
				</section>
				<section class="group code" aria-labelledby="g-code">
					<div class="grouphead"><h3 id="g-code">${ui.code}</h3></div>
					<ul class="rows">${phases.map((e) => row(e, { months, color: 'var(--code-bar)' })).join('')}
					</ul>
				</section>
			</div>`;
	}

	function highlights() {
		return data.highlights.map(({ id, text, link }) => {
			const e = data.projects.find((p) => p.id === id);
			return `
				<li class="hl">
					${picture(e.pic)}
					<div>
						<h3>${html(e.name)}</h3>
						<p class="meta"><span class="areas"><i class="sw" style="--c:var(--${e.areas[0]})"></i>${html(areaNames[e.areas[0]])}</span> <span>${html(e.when)}</span></p>
						<p class="what">${html(text)}</p>
						<ul class="nums">${e.stats.map((s) => `
							<li><b>${number(s.n)}</b> <span>${statLabel(s)}</span></li>`).join('')}
						</ul>${link ? `
						<p class="links"><a href="${attr(link[1])}" target="_blank" rel="noopener">${html(link[0])}</a></p>` : ''}
					</div>
				</li>`;
		}).join('');
	}

	const openSource = () => data.openSource.map((e) => `
				<li>
					<div><b class="name">${html(e.name)}</b><span class="role">${html(e.about)}</span></div>
					<p>${html(e.text)}</p>
					<p class="proof"><a href="${attr(e.url)}" target="_blank" rel="noopener">${e.count === 1 ? ui.mergedOne : fill(ui.merged, { n: e.count })}</a> <span>${html(e.when)}</span></p>
				</li>`).join('');

	// Mockup only: twenty sample projects from 2027 to 2031, to see how the page holds up.
	const keys = Object.keys(areaNames);
	const names = {
		en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
		fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
	}[lang];
	const sample = {
		en: { name: 'Sample project', role: 'A few words about it', status: 'Sample', to: 'to', text: 'A made-up entry, only here to test the layout with more projects.' },
		fr: { name: 'Projet d’exemple', role: 'Quelques mots à son sujet', status: 'Exemple', to: 'à', text: 'Une entrée inventée, seulement là pour tester la page avec plus de projets.' },
	}[lang];
	const capital = (s) => s[0].toUpperCase() + s.slice(1);
	const samples = Array.from({ length: 20 }, (_, i) => {
		const from = i * 3 + (i * 7) % 3;                       // months since January 2027
		const to = Math.min(from + [2, 0, 6, 1, 9, 0, 3][i % 7], 59);
		const iso = (m) => `${2027 + Math.floor(m / 12)}-${String(m % 12 + 1).padStart(2, '0')}`;
		const word = (m) => `${names[m % 12]} ${2027 + Math.floor(m / 12)}`;
		const first = keys[(i * 5) % 6], second = keys[(i * 5 + 2) % 6];
		return {
			id: `sample-${i + 1}`, name: `${sample.name} ${i + 1}`, role: sample.role, areas: i % 3 ? [first] : [first, second],
			periods: [[iso(from), iso(to)]], when: capital(from === to ? word(from) : `${word(from)} ${sample.to} ${word(to)}`),
			main: [2, 8, 13, 18].includes(i), status: sample.status, text: sample.text,
		};
	});
	const stillMain = ['keyboard', 'bevy-editor', 'openvoxel', 'unreal-vscode-helper', 'hugomeet', 'infinite-terrain'];
	const later = {
		...data, endYear: 2031, endMonth: 12,
		projects: [...samples, ...data.projects.map((p) => ({ ...p, main: stillMain.includes(p.id) }))],
	};
	const [ty, tm] = data.today.split('-').map(Number);
	const now = { ...data, endYear: ty, endMonth: tm };

	const areaCss = keys.map((a) => `.tl:has(#area-${a}:checked) .row:not([data-areas~="${a}"]):not(.code .row), .tl:has(#area-${a}:checked) .group[data-empty~="${a}"] { display: none; }`).join('\n');

	// Leave out every second year where the labels would touch: 38 px each, 528 px of text columns beside the wide axis.
	const yearCss = [now, later].map(({ endYear }) => {
		const n = endYear - data.firstYear + 1;
		const hide = `{ .years.n${n} span:nth-child(even) { display: none; } }`;
		return `@container tl (max-width: ${Math.min(979, 16 + 36 * n)}px) ${hide}\n@container tl (min-width: 980px) and (max-width: ${528 + 38 * n}px) ${hide}`;
	}).join('\n');

	const mock = {
		en: { controls: 'Mockup controls', title: 'Mockup of the front page', pick: 'Which timeline', today: 'Today', later: 'In 2031, with 20 sample projects added' },
		fr: { controls: 'Réglages de la maquette', title: 'Maquette de la page d’accueil', pick: 'Quelle frise', today: 'Aujourd’hui', later: 'En 2031, avec 20 projets d’exemple' },
	}[lang];
	const languages = { en: ['English', 'index.html'], fr: ['Français', 'fr.html'] };
	const [otherName, otherPage] = languages[other];

	const page = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hugo Cabel portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=League+Spartan:wght@500;600;700&display=swap">
<style>
${read('style.css')}
${areaCss}
${yearCss}
</style>
</head>
<body>
<aside class="mock" aria-label="${mock.controls}">
	<div class="wrap">
		<p>${mock.title}</p>
		<fieldset><legend class="sr">${mock.pick}</legend>
			<label><input type="radio" name="mock" value="today" checked> ${mock.today}</label>
			<label><input type="radio" name="mock" value="later"> ${mock.later}</label>
		</fieldset>
	</div>
</aside>
<header class="cover">
	<nav class="wrap nav" aria-label="${ui.menu}">
		<a href="#timeline">${ui.timeline}</a> <a href="#highlights">${ui.highlights}</a> <a href="#open-source">${ui.openSource}</a> <a href="#contact">${ui.contact}</a>
		<a class="lang" href="${otherPage}" lang="${other}" hreflang="${other}"><span class="full">${otherName}</span><span class="short" aria-hidden="true">${other.toUpperCase()}</span></a>
	</nav>
	<div class="wrap intro-row">
		<div>
			<h1>Hugo Cabel</h1>
			<p class="job">${ui.job}</p>
			<p class="intro">${html(ui.intro)}</p>
		</div>
		<ul class="contact">
			<li><a href="mailto:work@hugocabel.com">work@hugocabel.com</a></li>
			<li><a href="https://github.com/hcabel" target="_blank" rel="noopener">GitHub</a></li>
			<li><a href="https://www.linkedin.com/in/hugo-c-553701202/" target="_blank" rel="noopener">LinkedIn</a></li>
		</ul>
	</div>
</header>
<main class="wrap">
	<section class="tl" id="timeline" aria-labelledby="tl-title">${timeline(now)}
	</section>
	<section class="part" id="highlights" aria-labelledby="hl-title">
		<h2 id="hl-title">${ui.highlights}</h2>
		<ul class="hls">${highlights()}
		</ul>
	</section>
	<section class="part" id="open-source" aria-labelledby="oss-title">
		<h2 id="oss-title">${ui.openSource}</h2>
		<p class="hint">${ui.openSourceHint}</p>
		<ul class="ossl">${openSource()}
		</ul>
	</section>
</main>
<footer class="cover end" id="contact" aria-labelledby="ct-title">
	<div class="wrap">
		<h2 id="ct-title">${ui.contact}</h2>
		<p>${ui.contactHint}</p>
		<p class="mail"><a href="mailto:work@hugocabel.com">work@hugocabel.com</a></p>
		<ul class="contact">
			<li><a href="https://github.com/hcabel" target="_blank" rel="noopener">GitHub</a></li>
			<li><a href="https://www.linkedin.com/in/hugo-c-553701202/" target="_blank" rel="noopener">LinkedIn</a></li>
			<li><a href="https://www.youtube.com/c/hugocabel" target="_blank" rel="noopener">YouTube</a></li>
		</ul>
	</div>
</footer>
<template id="later">${timeline(later)}
</template>
<script>
${read('script.js')}
</script>
</body>
</html>
`;
	const file = languages[lang][1];
	writeFileSync(path.join(here, '..', file), page);
	console.log(`${file} ${(page.length / 1024).toFixed(0)} KB`);
}

build('en');
build('fr');
