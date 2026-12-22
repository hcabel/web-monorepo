import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
	areaNames,
	codeWays,
	contributions,
	firstYear,
	highlights,
	Month,
	Period,
	projects,
	work,
} from "./entries";
import { Locale, say } from "../lib/text";

const locales: Locale[] = ["en", "fr"];
const lined = [...work, ...projects];
const everything = [...work, ...projects, ...codeWays];

/** A few words, not a sentence. The longest one today is seven words. */
const MOST_WORDS = 8;

/** The first view stays short however many projects are added later. */
const MOST_MAIN_PROJECTS = 10;

/** A month as a number, so that two of them can be compared. */
function monthsIn(date: Month, end: boolean) {
	const [year, month] = date.split("-").map(Number);
	return year * 12 + (month ?? (end ? 12 : 1)) - 1;
}

const today = new Date();
const thisMonth = today.getFullYear() * 12 + today.getMonth();

describe("every entry", () => {
	it("has an id that no other entry uses", () => {
		const ids = everything.map((entry) => entry.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it.each(everything)("$id has a name in both languages", (entry) => {
		for (const locale of locales) {
			expect(say(entry.name, locale).trim()).not.toBe("");
		}
	});

	it.each(everything)("$id has a period in both languages", (entry) => {
		for (const locale of locales) {
			expect(say(entry.when, locale).trim()).not.toBe("");
		}
	});

	it.each(everything)("$id has a text in both languages", (entry) => {
		for (const locale of locales) {
			expect(say(entry.text, locale).trim()).not.toBe("");
		}
	});
});

describe("a line", () => {
	it.each(lined)("$id says what it is in a few words", (entry) => {
		for (const locale of locales) {
			const words = say(entry.role, locale).trim().split(/\s+/);
			expect(words[0]).not.toBe("");
			expect(words.length).toBeLessThanOrEqual(MOST_WORDS);
		}
	});

	it.each(lined)("$id has one main area and at most two others", (entry) => {
		expect(entry.areas.length).toBeGreaterThanOrEqual(1);
		expect(entry.areas.length).toBeLessThanOrEqual(3);
		expect(new Set(entry.areas).size).toBe(entry.areas.length);
		for (const area of entry.areas) {
			expect(areaNames).toHaveProperty(area);
		}
	});
});

describe("a period", () => {
	const periodsOf = (entry: { id: string; periods: Period[] }) =>
		entry.periods.map((period) => ({ id: entry.id, period }));
	const all = everything.flatMap(periodsOf);

	it.each(all)("$id $period is written as a month or a year", ({ period }) => {
		const [start, end] = period;
		expect(start).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
		if (end !== null) expect(end).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
	});

	it.each(all)("$id $period ends after it starts", ({ period }) => {
		const [start, end] = period;
		if (end === null) return;
		expect(monthsIn(end, true)).toBeGreaterThanOrEqual(monthsIn(start, false));
	});

	it.each(all)("$id $period is in the past and on the axis", ({ period }) => {
		const [start, end] = period;
		expect(monthsIn(start, false)).toBeGreaterThanOrEqual(firstYear * 12);
		// A year alone means somewhere in that year, so January is what it promises.
		expect(monthsIn(end ?? start, false)).toBeLessThanOrEqual(thisMonth);
	});

	it.each(everything)("$id keeps its periods apart and in order", (entry) => {
		let reached = -1;
		entry.periods.forEach(([start, end], i) => {
			expect(monthsIn(start, false)).toBeGreaterThan(reached);
			reached = monthsIn(end ?? start, true);
			// Only the last period of an entry can still be going on.
			if (end === null) expect(i).toBe(entry.periods.length - 1);
		});
	});
});

describe("the projects", () => {
	it(`have at most ${MOST_MAIN_PROJECTS} main ones`, () => {
		const main = projects.filter((project) => project.main);
		expect(main.length).toBeLessThanOrEqual(MOST_MAIN_PROJECTS);
	});

	it.each(projects.filter((p) => p.privateCode))(
		"$id with private code links to no code",
		(project) => {
			for (const link of project.links ?? []) {
				for (const locale of locales) {
					expect(say(link.url, locale)).not.toMatch(/github\.com\/hcabel/);
				}
			}
		}
	);
});

describe("a picture", () => {
	const pictured = projects.filter((project) => project.pic);

	it.each(pictured)("$id is a file of public/img", (project) => {
		const file = join(__dirname, "../public/img", project.pic.file);
		expect(existsSync(file)).toBe(true);
	});

	it.each(pictured)("$id is described in both languages", (project) => {
		for (const locale of locales) {
			expect(say(project.pic.alt, locale).trim()).not.toBe("");
		}
	});
});

describe("a contribution", () => {
	it.each(contributions)("$id names someone else's repository", (project) => {
		const repository = project.contribution.url.match(
			/^https:\/\/github\.com\/([^/]+)\/([^/?#]+)/
		);
		expect(repository).not.toBeNull();
		expect(repository[1].toLowerCase()).not.toBe("hcabel");
		expect(repository[2]).not.toBe("");
		expect(project.contribution.merged).toBeGreaterThanOrEqual(1);
	});
});

describe("the highlights", () => {
	it("are three", () => {
		expect(highlights).toHaveLength(3);
	});

	it("each have a different main area", () => {
		const mainAreas = highlights.map((project) => project.areas[0]);
		expect(new Set(mainAreas).size).toBe(highlights.length);
	});

	it.each(highlights)("$id has a public number and a picture", (project) => {
		expect(project.stats?.length).toBeGreaterThanOrEqual(1);
		expect(project.pic).toBeDefined();
	});
});
