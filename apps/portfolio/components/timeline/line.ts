import {
	Area,
	CodeWay,
	Project,
	statusNames,
	Text,
	ui,
	Work,
} from "../../content/entries";
import { Locale, say } from "../../lib/text";

/** Anything that gets a line of the timeline. */
export type Entry = Work | Project | CodeWay;

/*
 * A contribution says what the project is, not what was done to it: "Editor for
 * a Rust game engine" rather than "11 merged changes". The merge count is the
 * proof below the wall, and the two should not swap places.
 */
export const roleOf = (entry: Entry): Text | undefined => {
	const about = "contribution" in entry ? entry.contribution?.about : undefined;
	return about ?? ("role" in entry ? entry.role : undefined);
};

export const areasOf = (entry: Entry): Area[] =>
	"areas" in entry ? entry.areas : [];

export const isContribution = (entry: Entry): boolean =>
	"contribution" in entry && Boolean(entry.contribution);

/**
 * The period as the line writes it. A project that is still up and a
 * contribution each add their own word, so the entry says what it is without
 * being opened and the two never disagree with the status below it.
 */
export function whenOf(entry: Entry, locale: Locale): string {
	const marks: string[] = [];
	if ("stillOnline" in entry && entry.stillOnline) {
		marks.push(say(ui.stillOnline, locale));
	}
	if (isContribution(entry)) marks.push(say(ui.openSourceMark, locale));
	return [say(entry.when, locale), ...marks].join(", ");
}

/** The three strings a line writes, resolved once for the layout and the drawing. */
export function textsOf(entry: Entry, locale: Locale) {
	const role = roleOf(entry);
	return {
		name: say(entry.name, locale),
		role: role ? say(role, locale) : "",
		when: whenOf(entry, locale),
	};
}

/** The status as the details write it. */
export function statusOf(project: Project, locale: Locale): string {
	const status = say(statusNames[project.status], locale);
	return project.stillOnline
		? `${status}, ${say(ui.stillOnline, locale)}`
		: status;
}
