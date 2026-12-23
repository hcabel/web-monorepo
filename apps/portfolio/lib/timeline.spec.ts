import { describe, expect, it } from "vitest";

import { Period, projects, work } from "../content/entries";
import {
	axisMonths,
	axisYears,
	datePlace,
	endOf,
	labelPlace,
	monthOf,
	newest,
	packed,
	place,
} from "./timeline";

/** December 2026, the eighth year of the axis, so the axis covers 96 months. */
const MONTHS = axisMonths(new Date("2026-12-22T00:00:00Z"));

const entry = (...periods: Period[]) => ({ periods });

describe("the axis", () => {
	it("starts at January of the first year", () => {
		expect(monthOf("2019-01")).toBe(0);
		expect(monthOf("2019-12")).toBe(11);
		expect(monthOf("2020-01")).toBe(12);
	});

	it("ends with the month we are in", () => {
		expect(MONTHS).toBe(96);
		expect(axisMonths(new Date("2027-01-15T00:00:00Z"))).toBe(97);
	});

	it("has one label per year", () => {
		const years = axisYears(MONTHS);
		expect(years).toHaveLength(8);
		expect(years[0]).toEqual({ year: 2019, month: 0 });
		expect(years.at(-1)).toEqual({ year: 2026, month: 84 });
	});

	it("reaches the month after the last one worked", () => {
		expect(endOf("2019-01")).toBe(1);
		expect(endOf("2019")).toBe(12);
	});
});

describe("an entry that is still going on", () => {
	const placed = place(entry(["2025-10", null]), MONTHS);

	it("reaches the end of the axis", () => {
		expect(placed.bars).toHaveLength(1);
		expect(placed.bars[0].from).toBe(monthOf("2025-10"));
		expect(placed.bars[0].to).toBe(MONTHS);
		expect(placed.bars[0].now).toBe(true);
	});

	it("is listed before every entry that has ended", () => {
		const ongoing = place(entry(["2025-10", null]), MONTHS);
		const over = place(entry(["2019-01", "2026-11"]), MONTHS);
		expect(ongoing.ended).toBeGreaterThan(over.ended);
	});
});

describe("an entry with several periods", () => {
	const keyboard = place(
		entry(
			["2024-04", "2024-06"],
			["2024-11", "2024-11"],
			["2025-12", "2026-05"],
			["2026-12", null]
		),
		MONTHS
	);

	it("gets one bar per period", () => {
		expect(keyboard.bars).toHaveLength(4);
		expect(keyboard.bars.map((bar) => bar.from)).toEqual([
			monthOf("2024-04"),
			monthOf("2024-11"),
			monthOf("2025-12"),
			monthOf("2026-12"),
		]);
	});

	it("spans from its first month to its last", () => {
		expect(keyboard.from).toBe(monthOf("2024-04"));
		expect(keyboard.to).toBe(MONTHS);
		// The dates sit after the last bar, not after the first.
		expect(keyboard.last).toBe(monthOf("2026-12"));
	});

	it("claims no work in the breaks", () => {
		const covered = keyboard.bars.map((bar) => [bar.from, bar.to]);
		expect(covered).toEqual([
			[63, 66],
			[70, 71],
			[83, 89],
			[95, 96],
		]);
	});
});

describe("a year without a month", () => {
	it("fades over the year it ends in", () => {
		const school = place(entry(["2019-01", "2023"]), MONTHS);
		expect(school.bars[0].to).toBe(endOf("2023"));
		expect(school.bars[0].fades).toBe(true);
		expect(school.bars[0].vague).toBeUndefined();
	});

	it("is paler when the whole year is unknown", () => {
		const vague = place(entry(["2021", "2021"]), MONTHS);
		expect(vague.bars[0].from).toBe(monthOf("2021"));
		expect(vague.bars[0].to).toBe(endOf("2021"));
		expect(vague.bars[0].vague).toBe(true);
	});

	it("only promises that the work ended somewhere in that year", () => {
		const year = place(entry(["2019-01", "2023"]), MONTHS);
		const january = place(entry(["2019-01", "2023-01"]), MONTHS);
		const march = place(entry(["2019-01", "2023-03"]), MONTHS);
		expect(year.ended).toBeLessThan(march.ended);
		expect(year.ended).toBeLessThan(january.ended);
	});
});

describe("a contribution of a couple of days", () => {
	const rmk = place(entry(["2025-02", "2025-02"]), MONTHS);

	it("is one month wide, which the axis draws as a point", () => {
		expect(rmk.bars[0].from).toBe(monthOf("2025-02"));
		expect(rmk.bars[0].to).toBe(monthOf("2025-02") + 1);
		expect(rmk.to - rmk.from).toBe(1);
	});

	it("takes its place by date like any other entry", () => {
		const order = newest(
			[entry(["2024-08", "2024-08"]), entry(["2025-02", "2025-02"])],
			MONTHS
		);
		expect(order[0].entry.periods[0][0]).toBe("2025-02");
	});
});

describe("the name on its bar", () => {
	it("goes on a bar long enough for the name and the few words after it", () => {
		const long = place(entry(["2019-01", null]), MONTHS);
		expect(labelPlace(long, "Linux setup", "Neovim and NixOS", MONTHS, true))
			.toBe("in");
	});

	it("takes the name alone when the bar fits that and no more", () => {
		const job = place(entry(["2021-03", "2023-03"]), MONTHS);
		const where = labelPlace(job, "MADO XR", "Lead software engineer", MONTHS, true);
		expect(where).toBe("in-name");
	});

	it("goes to the margin when the bar is too short for the name", () => {
		const brief = place(entry(["2019-05", "2019-06"]), MONTHS);
		expect(labelPlace(brief, "FDF", "Height maps drawn in 3D", MONTHS, true))
			.toBe("after");
	});

	it("goes before a bar that only leaves room on its left", () => {
		// Still going on, so nothing can sit to its right.
		const ongoing = place(entry(["2023-03", null]), MONTHS);
		expect(labelPlace(ongoing, "x".repeat(45), "", MONTHS, true)).toBe("before");
	});

	it("starts where a run across the whole axis starts, with no margin left", () => {
		const whole = place(entry(["2019-01", null]), MONTHS);
		expect(labelPlace(whole, "By hand", "", MONTHS, false)).toBe("at");
	});

	it("never sits on an entry picked up again, because of the gaps", () => {
		const broken = place(
			entry(["2019-01", "2019-06"], ["2026-01", null]),
			MONTHS
		);
		expect(["after", "before", "at"]).toContain(
			labelPlace(broken, "Split keyboard", "", MONTHS, false)
		);
	});

	it("lands somewhere for every entry, in either language", () => {
		for (const e of [...work, ...projects]) {
			const placed = place(e, MONTHS);
			for (const name of ["x".repeat(3), "x".repeat(60)]) {
				expect(["in", "in-name", "after", "before", "at"]).toContain(
					labelPlace(placed, name, "y".repeat(20), MONTHS, placed.bars.length === 1)
				);
			}
		}
	});
});

describe("the written period", () => {
	it("takes the side the name left free", () => {
		const late = place(entry(["2024-10", "2024-11"]), MONTHS);
		expect(datePlace(late, "Oct to Nov 2024", "after", MONTHS)).toBe("before");
		expect(datePlace(late, "Oct to Nov 2024", "before", MONTHS)).toBe("after");
	});

	it("is left off the line when neither side has room", () => {
		const whole = place(entry(["2019-01", null]), MONTHS);
		expect(datePlace(whole, "From 2019", "none", MONTHS)).toBe("none");
	});
});

describe("a lane", () => {
	it("keeps entries that do not touch on one line", () => {
		expect(packed([
			{ left: 0, right: 100 },
			{ left: 140, right: 240 },
			{ left: 280, right: 380 },
		])).toEqual([0, 0, 0]);
	});

	it("steps an entry down only when it would collide", () => {
		expect(packed([
			{ left: 0, right: 200 },
			{ left: 100, right: 300 },
			{ left: 320, right: 400 },
		])).toEqual([0, 1, 1]);
	});

	it("never hands a line back, so the lane reads in the written order", () => {
		const rows = packed([
			{ left: 0, right: 200 },
			{ left: 100, right: 300 },
			{ left: 320, right: 400 },
			{ left: 90, right: 180 },
		]);
		expect(rows).toEqual([...rows].sort((a, b) => a - b));
	});

	it("gives four ways of writing code at once four lines", () => {
		const ways = [0, 1, 2, 3].map((i) => ({ left: i * 10, right: 700 }));
		expect(Math.max(...packed(ways)) + 1).toBe(4);
	});
});
