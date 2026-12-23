import { CSSProperties } from "react";

import { areaNames, ui, Work } from "../../content/entries";
import { Locale, say } from "../../lib/text";
import { Bar, internshipBar, Layout, Placed } from "../../lib/timeline";
import { Entry, areasOf, isContribution, textsOf } from "./line";
import { Marked } from "./Marked";

/** Custom properties carry the months to the stylesheet, which turns them into percentages. */
const vars = (values: Record<string, number | string>) => values as CSSProperties;

const classes = (...names: (string | false | undefined)[]) =>
	names.filter(Boolean).join(" ");

const barClass = (bar: Bar, oss: boolean) =>
	classes(
		"bar",
		bar.now && "now",
		bar.vague && "vague",
		bar.fades && "fades",
		oss && "oss"
	);

const asWork = (entry: Entry): Work | null =>
	"internship" in entry ? (entry as Work) : null;

export interface TrackProps {
	placed: Placed<Entry>;
	months: number;
	locale: Locale;
	layout: Layout;
}

/**
 * One entry drawn on the shared axis, with its name on its own bar. Where the
 * name goes was decided in `lib/timeline.ts`; this only draws it. The period is
 * read out even when the line has no room to write it, because a bar alone does
 * not say which months it covers.
 */
export function Track({ placed, months, locale, layout }: TrackProps) {
	const { entry, bars } = placed;
	const { name, role, when } = textsOf(entry, locale);
	const oss = isContribution(entry);
	const job = asWork(entry);
	const ship = internshipBar(job?.internship, months);
	const inside = layout.label === "in" || layout.label === "in-name";
	const inLabel = layout.withRole && (layout.label === "in" || !inside);

	return (
		<span className="tr" style={vars({ "--i": layout.inFrom })}>
			<span className="rail" aria-hidden="true">
				{bars.length > 1 && (
					<i
						className="link"
						style={vars({ "--a": placed.from, "--b": placed.to })}
					/>
				)}
				{bars.map((bar, i) => (
					<i
						key={i}
						className={barClass(bar, oss)}
						style={vars({ "--a": bar.from, "--b": bar.to })}
					/>
				))}
				{ship && (
					<i className="ship" style={vars({ "--a": ship.from, "--b": ship.to })} />
				)}
			</span>
			<span className={`lab ${layout.label}`}>
				<b>
					<Marked text={name} />
				</b>
				{role && inLabel && (
					<em>
						<Marked text={role} />
					</em>
				)}
			</span>
			{/*
			 * The few words, when the label did not take them. In the wide layout
			 * they show on whichever side of the bar had room — the right one
			 * first — and in the narrow one, where the line is text again, always.
			 */}
			{role && !inLabel && (
				<em
					className={classes(
						"role",
						layout.role !== "none" && "out",
						layout.role === "before" && "before"
					)}
				>
					<Marked text={role} />
				</em>
			)}
			{/*
			 * The period is written on every line of the narrow layout, where the
			 * line is text and has room. In the wide one a lane has no room for it
			 * beside the name, so it is hidden there and still read out.
			 */}
			<span className={`dt ${layout.date}`}>{when}</span>
			{ship && job?.internshipWhen && (
				<span className="sr">
					{`${say(ui.internship, locale)}: ${say(job.internshipWhen, locale)}`}
				</span>
			)}
			{areasOf(entry).length > 0 && (
				<span className="sr">
					{areasOf(entry)
						.map((area) => say(areaNames[area], locale))
						.join(", ")}
				</span>
			)}
		</span>
	);
}
