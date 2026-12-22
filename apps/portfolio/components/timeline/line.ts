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

export const roleOf = (entry: Entry): Text | undefined =>
	"role" in entry ? entry.role : undefined;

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

/** The status as the details write it. */
export function statusOf(project: Project, locale: Locale): string {
	const status = say(statusNames[project.status], locale);
	return project.stillOnline
		? `${status}, ${say(ui.stillOnline, locale)}`
		: status;
}
