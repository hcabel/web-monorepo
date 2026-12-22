import { firstYear, Month, Period } from "../content/entries";

/**
 * Where the bars of an entry sit on the shared year axis, and where its period
 * is written. Everything is counted in months since January of `firstYear`, so
 * a bar becomes a percentage of the axis and nothing has to be measured.
 */

/** One stretch of work, drawn as one bar. */
export interface Bar {
	/** The month it starts at. */
	from: number;
	/** The month it reaches, which is the one after the last month worked. */
	to: number;
	/** Still going on, so the bar runs to the end of the axis. */
	now?: true;
	/** A whole year whose months are unknown, so the bar is paler. */
	vague?: true;
	/** It ends in an unknown month, so the bar fades over that year. */
	fades?: true;
}

/** An entry with its bars, ready to be drawn. */
export interface Placed<E> {
	entry: E;
	bars: Bar[];
	/** The first month of the entry, and the month its last bar reaches. */
	from: number;
	to: number;
	/** The month the last bar of the entry starts at, for the dates written after it. */
	last: number;
	/** The month the entry ended on. Entries that end later are listed first. */
	ended: number;
}

/** Where the period of an entry is written, next to its bar. */
export type Side = "after" | "before" | "above" | "above end";

/** Months since January of the first year. A year alone counts from January. */
export function monthOf(date: Month): number {
	const [year, month] = date.split("-").map(Number);
	return (year - firstYear) * 12 + (month ?? 1) - 1;
}

/** The month a period reaches. A year alone runs to the end of that year. */
export function endOf(date: Month): number {
	return date.includes("-") ? monthOf(date) + 1 : monthOf(date) + 12;
}

/** How many months the axis covers. It ends with the month we are in. */
export function axisMonths(today: Date): number {
	return (today.getFullYear() - firstYear) * 12 + today.getMonth() + 1;
}

/** The years of the axis, each at the month it starts. */
export function axisYears(months: number): { year: number; month: number }[] {
	return Array.from({ length: Math.ceil(months / 12) }, (whole, i) => ({
		year: firstYear + i,
		month: i * 12,
	}));
}

function bar([start, end]: Period, months: number): Bar {
	const drawn: Bar = {
		from: monthOf(start),
		to: end === null ? months : endOf(end),
	};
	if (end === null) drawn.now = true;
	else if (!end.includes("-")) {
		if (start === end) drawn.vague = true;
		else drawn.fades = true;
	}
	return drawn;
}

/** An entry with its bars placed on an axis of `months` months. */
export function place<E extends { periods: Period[] }>(
	entry: E,
	months: number
): Placed<E> {
	const bars = entry.periods.map((period) => bar(period, months));
	const ends = entry.periods.map(([start, end]) =>
		// A year alone only promises that the work ended somewhere in it.
		end === null ? months : end.includes("-") ? endOf(end) : monthOf(end)
	);
	return {
		entry,
		bars,
		from: Math.min(...bars.map((b) => b.from)),
		to: Math.max(...bars.map((b) => b.to)),
		last: Math.max(...bars.map((b) => b.from)),
		ended: Math.max(...ends),
	};
}

/** The entry that ends last comes first. Two that end together: the older one first. */
export function newestFirst<E>(a: Placed<E>, b: Placed<E>): number {
	return b.ended - a.ended || b.from - a.from;
}

/** Every entry placed on the axis, the newest first. */
export function newest<E extends { periods: Period[] }>(
	entries: E[],
	months: number
): Placed<E>[] {
	return entries.map((entry) => place(entry, months)).sort(newestFirst);
}

/** Every entry placed on the axis, in the order it is written. */
export function asWritten<E extends { periods: Period[] }>(
	entries: E[],
	months: number
): Placed<E>[] {
	return entries.map((entry) => place(entry, months));
}

/** The axis is this wide, in px, on the narrowest screen that uses the wide layout. */
const NARROWEST_AXIS = 452;

/** About how wide a period is, in px, at the size the axis writes it. */
function widthOf(when: string) {
	return when.length * 6.6 + 14;
}

/**
 * The period goes after the bar, before it, or above it when neither side has
 * room. Above the bar it starts where the bar starts, unless it would then
 * leave the axis, in which case it ends with the axis instead. The choice is
 * made here, from the written period, so that nothing has to be measured in the
 * browser. French periods can be a third longer than English ones.
 */
export function sideOf(
	{ from, to }: { from: number; to: number },
	when: string,
	months: number
): Side {
	const need = widthOf(when);
	if ((1 - to / months) * NARROWEST_AXIS >= need) return "after";
	if ((from / months) * NARROWEST_AXIS >= need) return "before";
	return (1 - from / months) * NARROWEST_AXIS >= need ? "above" : "above end";
}
