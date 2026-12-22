import { CSSProperties, ReactNode } from "react";

import { areaNames } from "../../content/entries";
import { Locale, say } from "../../lib/text";
import { Bar, Placed, sideOf } from "../../lib/timeline";
import { Entry, areasOf, isContribution, roleOf, whenOf } from "./line";
import { Marked } from "./Marked";

/** Custom properties carry the months to the stylesheet, which turns them into percentages. */
const vars = (values: Record<string, number | string>) => values as CSSProperties;

const classes = (...names: (string | false | undefined)[]) =>
	names.filter(Boolean).join(" ");

function barClass(bar: Bar, oss: boolean) {
	return classes("bar", bar.now && "now", bar.vague && "vague", bar.fades && "fades", oss && "oss");
}

export interface RowProps {
	placed: Placed<Entry>;
	months: number;
	locale: Locale;
	/** The work and code groups use one color each, instead of an area color. */
	color?: string;
	/** Left out of the first view. */
	minor?: boolean;
	/** What the line shows once it is opened. */
	children?: ReactNode;
}

export function Row({
	placed,
	months,
	locale,
	color,
	minor,
	children,
}: RowProps) {
	const { entry, bars } = placed;
	const areas = areasOf(entry);
	const role = roleOf(entry);
	const when = whenOf(entry, locale);
	const oss = isContribution(entry);
	// Without areas there is no text column to fit the dates around.
	const side = areas.length ? ` ${sideOf(placed, when, months)}` : "";

	return (
		<li
			className={classes("row", minor && "minor")}
			data-areas={areas.join(" ")}
			style={vars({
				"--s": placed.from,
				"--e": placed.to,
				"--l": placed.last,
				"--c": color ?? `var(--${areas[0]})`,
			})}
		>
			<details>
				<summary>
					<span className="line">
						<svg
							className="chev"
							viewBox="0 0 20 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M8 7l5 5-5 5" />
						</svg>
						<span className="name">
							<Marked text={say(entry.name, locale)} />
							{role && (
								<span className="role">
									<Marked text={say(role, locale)} />
								</span>
							)}
						</span>
						<span className="meta">
							{areas.length > 0 && (
								<span className="areas">
									<i
										className="sw"
										style={vars({ "--c": `var(--${areas[0]})` })}
									/>
									<span>
										{say(areaNames[areas[0]], locale)}
										{areas.length > 1 && (
											<span className="also">
												{`, ${areas
													.slice(1)
													.map((area) => say(areaNames[area], locale))
													.join(", ")}`}
											</span>
										)}
									</span>
								</span>
							)}
							<span className={`when${side}`}>{when}</span>
						</span>
						<span className="track" aria-hidden="true">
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
						</span>
					</span>
				</summary>
				{/* The id is the entry's address: /en/landing#hugomeet opens this line. */}
				<div className="panel" id={entry.id}>
					{children}
				</div>
			</details>
		</li>
	);
}
