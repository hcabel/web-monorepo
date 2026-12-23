import { CSSProperties, ReactNode } from "react";

import { Work } from "../../content/entries";
import { Locale } from "../../lib/text";
import { endOf, LaneFit, Layout, layoutOf, Placed } from "../../lib/timeline";
import { Entry, areasOf, textsOf } from "./line";
import { Track } from "./Track";

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const classes = (...names: (string | false | undefined)[]) =>
	names.filter(Boolean).join(" ");

/** Where an internship reaches, so a name written on the bar starts after it. */
const shipTo = (entry: Entry, months: number) => {
	const job = "internship" in entry ? (entry as Work) : null;
	if (!job?.internship) return undefined;
	const [, end] = job.internship;
	return end === null ? months : endOf(end);
};

/** The layout of one entry, from the strings it writes. */
export function layoutFor(
	placed: Placed<Entry>,
	months: number,
	locale: Locale,
	fit: LaneFit = {}
): Layout {
	const { name, role, when } = textsOf(placed.entry, locale);
	return layoutOf(
		placed,
		name,
		role,
		when,
		months,
		shipTo(placed.entry, months),
		fit
	);
}

interface Common {
	placed: Placed<Entry>;
	months: number;
	locale: Locale;
	layout: Layout;
	/** The ways of writing code use one colour, instead of an area colour. */
	color?: string;
	children?: ReactNode;
}

const shared = ({ placed, color }: Common) => {
	const areas = areasOf(placed.entry);
	return {
		"data-areas": areas.join(" "),
		style: vars({
			"--s": placed.from,
			"--e": placed.to,
			"--l": placed.last,
			"--c": color ?? `var(--${areas[0]})`,
		}),
	};
};

export interface RowProps extends Common {
	/** Left out of the first view. */
	minor?: boolean;
	/**
	 * Something that simply runs, rather than something that was built. Drawn as
	 * a thin rule so that years of having a thing do not outweigh the work.
	 */
	quiet?: boolean;
}

/** One entry on its own line, which is how projects are drawn. */
export function Row({ minor, quiet, children, ...rest }: RowProps) {
	return (
		<li
			className={classes("row", minor && "minor", quiet && "quiet")}
			{...shared(rest)}
		>
			<details>
				<summary>
					<span className="nm" aria-hidden="true" />
					<Track {...rest} />
				</summary>
				{/* The id is the entry's address: /en/preview#hugomeet opens this line. */}
				<div className="panel" id={rest.placed.entry.id}>
					{children}
				</div>
			</details>
		</li>
	);
}

export interface SegProps extends Common {
	/** Which line of the lane this entry takes, so names never collide. */
	row: number;
}

/**
 * One entry sharing a lane with the others of its group, which is how work,
 * school, open source and the ways of writing code are drawn. The summary
 * covers the whole axis so that the bar and the name keep the axis as their
 * measure, and lets the pointer through everywhere except the marks
 * themselves, so neighbours on the same line stay reachable.
 */
export function Seg({ row, children, ...rest }: SegProps) {
	const base = shared(rest);
	return (
		<details
			className="seg"
			{...base}
			style={{ ...base.style, "--row": row } as CSSProperties}
		>
			<summary>
				<Track {...rest} />
			</summary>
			<div className="panel" id={rest.placed.entry.id}>
				{children}
			</div>
		</details>
	);
}
