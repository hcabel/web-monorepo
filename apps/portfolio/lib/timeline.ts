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
const NARROWEST_AXIS = 700;

/** About how wide a period is, in px, at the size the axis writes it. */
function widthOf(when: string) {
	return when.length * 6.6 + 14;
}

/**
 * Where the name of an entry is written. The wall puts it on its own bar, so a
 * long bar carries the name and the few words after it, a shorter one carries
 * the name alone, and a bar too short for either hands the whole label to the
 * margin beside it. The choice is made when the page is built, from the length
 * of the text and the narrowest axis, so nothing has to be measured in the
 * browser and French names can be a third longer than English ones.
 */
export type LabelPlace = "in" | "in-name" | "after" | "before" | "at";

const nameWidth = (text: string) => text.length * 7.1;
const roleWidth = (text: string) => text.length * 6.3;

export function labelPlace(
	{ from, to }: { from: number; to: number },
	name: string,
	role: string,
	months: number,
	/** An entry picked up again is several bars with gaps, so nothing sits on it. */
	oneBar: boolean
): LabelPlace {
	const span = ((to - from) / months) * NARROWEST_AXIS;
	if (oneBar) {
		if (span >= nameWidth(name) + roleWidth(role) + 34) return "in";
		if (span >= nameWidth(name) + 24) return "in-name";
	}
	const need = nameWidth(name) + roleWidth(role) + 16;
	const after = (1 - to / months) * NARROWEST_AXIS;
	if (after >= need) return "after";
	const before = (from / months) * NARROWEST_AXIS;
	if (before >= need) return "before";
	// A run that covers the whole axis leaves no margin on either side, so the
	// label starts where the run does and the rule passes behind it.
	return "at";
}

/**
 * The period takes whichever side the name left free, and is left off the line
 * when neither side has room. It is still read out, because the bar alone does
 * not say which months it covers.
 */
export type DatePlace = "after" | "before" | "none";

/** Which side of the bar the few words after a name took. */
export type RolePlace = "after" | "before" | "none";

/** Room in px beside the bars, where the margin can hold something. */
export const roomAfter = (to: number, months: number) =>
	(1 - to / months) * NARROWEST_AXIS;
export const roomBefore = (from: number, months: number) =>
	(from / months) * NARROWEST_AXIS;

/** How wide the few words after a name are, at the size the wall writes them. */
export const roleRoom = (role: string) => roleWidth(role) + 16;

export function datePlace(
	{ from, to }: { from: number; to: number },
	when: string,
	/** The side the name or its few words already took. */
	taken: DatePlace,
	months: number
): DatePlace {
	const need = widthOf(when);
	if (taken !== "after" && roomAfter(to, months) >= need) return "after";
	if (taken !== "before" && roomBefore(from, months) >= need) return "before";
	return "none";
}

/** The stretch of a job that was an internship, drawn hatched on the same bar. */
export function internshipBar(
	period: Period | undefined,
	months: number
): Bar | null {
	return period ? bar(period, months) : null;
}

/**
 * Everything the stylesheet needs to draw one line, decided here so that the
 * same numbers settle where the name goes and how many lines the lane needs.
 */
export interface Layout {
	label: LabelPlace;
	/** The side the few words took when the label could not hold them. */
	role: RolePlace;
	/** A lane leaves the few words to the margin, so neighbours keep one line. */
	withRole: boolean;
	date: DatePlace;
	/** Where a label written on the bar starts, in months. */
	inFrom: number;
	/** What the whole line takes on the axis, in px of the narrowest axis. */
	left: number;
	right: number;
}

/** How an entry has to behave because of the line it was given. */
export interface LaneFit {
	/**
	 * The entry shares a lane, so its name goes on the bar alone and its period
	 * is read out rather than written: neighbours need the room.
	 */
	lean?: boolean;
	/**
	 * The few words after the name are kept even on a shared lane, in whichever
	 * margin has room. Work uses this: a job without its title says too little.
	 */
	withRole?: boolean;
	/**
	 * The rule is too thin to carry a name, so the label always goes to the
	 * margin. The ways of writing code are drawn this way.
	 */
	outside?: boolean;
}

export function layoutOf(
	placed: { from: number; to: number; last: number; bars: Bar[] },
	name: string,
	role: string,
	when: string,
	months: number,
	/** The month an internship reaches, so the name starts after the hatching. */
	shipTo?: number,
	fit: LaneFit = {}
): Layout {
	// A lane writes the name and nothing else, so neighbours keep one line.
	const shown = fit.lean ? "" : role;
	/*
	 * A bar whose months are unknown is drawn at 45%, which no white name
	 * survives, so such an entry hands its label to the margin like a thin rule.
	 */
	const solid = placed.bars.length === 1 && !placed.bars[0].vague;
	const label = labelPlace(placed, name, shown, months, !fit.outside && solid);
	const inside = label === "in" || label === "in-name";
	/*
	 * The few words are homeless when the label did not take them: on a lane the
	 * label never does, and elsewhere only a bar too short for both leaves them
	 * out. They go to whichever margin has room, the right one first.
	 */
	const writesRole = fit.withRole ?? !fit.lean;
	const homeless =
		writesRole && role !== "" && (fit.lean ? inside : label === "in-name");
	const roleOut: RolePlace = !homeless
		? "none"
		: roomAfter(placed.to, months) >= roleRoom(role)
		? "after"
		: roomBefore(placed.from, months) >= roleRoom(role)
		? "before"
		: "none";
	const taken: DatePlace =
		label === "after" || label === "before" ? label : inside ? roleOut : "none";
	const date = fit.lean ? "none" : datePlace(placed, when, taken, months);

	const barLeft = (placed.from / months) * NARROWEST_AXIS;
	const barRight = Math.max((placed.to / months) * NARROWEST_AXIS, barLeft + 12);
	const labelWidth =
		nameWidth(name) + (inside && label !== "in" ? 0 : roleWidth(shown)) + 10;
	let left = barLeft;
	let right = barRight;
	if (label === "after") right = Math.max(right, barRight + 9 + labelWidth);
	if (label === "before") left = Math.min(left, barLeft - 9 - labelWidth);
	if (label === "at") right = Math.max(right, barLeft + labelWidth);
	if (roleOut === "after") right = Math.max(right, barRight + 9 + roleRoom(role));
	if (roleOut === "before") left = Math.min(left, barLeft - 9 - roleRoom(role));
	if (date === "after") right = Math.max(right, barRight + 9 + widthOf(when));
	if (date === "before") left = Math.min(left, barLeft - 9 - widthOf(when));

	return {
		label,
		role: roleOut,
		withRole: !fit.lean,
		date,
		inFrom: shipTo !== undefined && inside ? shipTo : placed.from,
		left,
		right,
	};
}

/**
 * How many lines a lane needs, and which one each entry takes. Entries that do
 * not touch share a line, which is what keeps a lane short; entries that would
 * collide — with their names, not only their bars — step down to the next one,
 * which is what lets four ways of writing code run at once.
 *
 * Lines are handed out in the order the entries are written and a line is never
 * handed back, so the lane reads top to bottom in that same order. Packing by
 * position instead would be a little tighter and would sometimes put a later
 * entry above an earlier one, which is a different order from the one the page
 * is read in and from the one the narrow layout shows.
 */
export function packed(spans: { left: number; right: number }[]): number[] {
	const ends: number[] = [];
	const rows: number[] = [];
	let floor = 0;
	for (const span of spans) {
		let at = floor;
		while (at < ends.length && span.left < ends[at] + 10) at++;
		ends[at] = span.right;
		rows.push(at);
		floor = at;
	}
	return rows;
}
