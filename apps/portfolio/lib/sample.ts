import {
	Area,
	areaNames,
	CodeWay,
	codeWays,
	firstYear,
	Project,
	projects,
	Work,
	work,
} from "../content/entries";
import { endOf } from "./timeline";

/**
 * A timeline filled out to the size it is allowed to reach: forty projects
 * over fifteen years. Only the test page uses this, to check that the layout
 * still holds once the real page is years older than it is today.
 */

/** How far the timeline has to stay readable. */
export const SAMPLE_PROJECTS = 40;
export const SAMPLE_YEARS = 15;

/** The most projects the first view may list, as the content test says. */
const MOST_MAIN = 10;

/** The last month of the axis the test page draws. */
export const sampleToday = new Date(
	Date.UTC(firstYear + SAMPLE_YEARS - 1, 11, 15)
);

const areaKeys = Object.keys(areaNames) as Area[];

const monthNames = {
	en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
	fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
};

const words = {
	en: { name: "Sample project", role: "A few words about it", to: "to", text: "A made-up entry, only here to test the page with more projects." },
	fr: { name: "Projet d’exemple", role: "Quelques mots à son sujet", to: "à", text: "Une entrée inventée, seulement là pour tester la page avec plus de projets." },
};

const capital = (word: string) => word[0].toUpperCase() + word.slice(1);

/** The month the real projects end, so the made-up ones start after them. */
const afterTheRealOnes = projects.reduce(
	(latest, project) =>
		project.periods.reduce(
			(so, [, end]) => Math.max(so, end === null ? 0 : endOf(end)),
			latest
		),
	0
);

function sampleProject(i: number): Project {
	const start = afterTheRealOnes + i * 3 + ((i * 7) % 3);
	const end = Math.min(
		start + [2, 0, 6, 1, 9, 0, 3][i % 7],
		SAMPLE_YEARS * 12 - 1
	);
	const iso = (month: number) =>
		`${firstYear + Math.floor(month / 12)}-${String((month % 12) + 1).padStart(2, "0")}`;
	const said = (month: number, lang: "en" | "fr") =>
		`${monthNames[lang][month % 12]} ${firstYear + Math.floor(month / 12)}`;
	const when = (lang: "en" | "fr") =>
		capital(
			start === end
				? said(start, lang)
				: `${said(start, lang)} ${words[lang].to} ${said(end, lang)}`
		);
	return {
		id: `sample-${i + 1}`,
		name: { en: `${words.en.name} ${i + 1}`, fr: `${words.fr.name} ${i + 1}` },
		role: { en: words.en.role, fr: words.fr.role },
		areas:
			i % 3
				? [areaKeys[(i * 5) % areaKeys.length]]
				: [areaKeys[(i * 5) % areaKeys.length], areaKeys[(i * 5 + 2) % areaKeys.length]],
		periods: [[iso(start), iso(end)]],
		when: { en: when("en"), fr: when("fr") },
		status: "experiment",
		text: { en: words.en.text, fr: words.fr.text },
	};
}

/** Forty projects: the made-up ones, newest first, then the real ones. */
export const sampleProjects: Project[] = (() => {
	const made = Array.from({ length: SAMPLE_PROJECTS - projects.length }, (whole, i) =>
		sampleProject(i)
	);
	// A few of the new ones take the first view's places, as they would in time.
	const newMain = made.filter((sample, i) => i % 6 === 2);
	for (const sample of newMain) sample.main = true;
	// The oldest main projects step aside, so the first view keeps its limit.
	let left = MOST_MAIN - newMain.length;
	const kept = projects.map((project) => {
		if (!project.main) return project;
		if (left > 0) {
			left--;
			return project;
		}
		const { main, ...rest } = project;
		return rest as Project;
	});
	return [...made, ...kept];
})();

export const sampleWork: Work[] = work;
export const sampleCodeWays: CodeWay[] = codeWays;
