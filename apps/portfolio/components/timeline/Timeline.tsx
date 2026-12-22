import { CSSProperties, Fragment } from "react";

import {
	Area,
	areaNames,
	CodeWay,
	codeWays as realCodeWays,
	Project,
	projects as realProjects,
	ui,
	Work,
	work as realWork,
} from "../../content/entries";
import { fill, Locale, say } from "../../lib/text";
import { asWritten, axisMonths, axisYears, newest } from "../../lib/timeline";
import { Details } from "./Details";
import { Entry, areasOf } from "./line";
import { Row } from "./Row";
import { TimelineScript } from "./TimelineScript";

const vars = (values: Record<string, number | string>) => values as CSSProperties;

/**
 * Years are left out as the axis narrows: every second one, then every third,
 * and so on, so that two labels never touch. How many years the axis covers is
 * only known when the page is built, so these rules are written with it
 * instead of living in the stylesheet.
 *
 * Narrower rules come last, so the one that leaves out the most years wins
 * where several of them match.
 */
function yearRules(count: number) {
	const everyNth = (step: number) =>
		`.years.n${count} span:not(:nth-child(${step}n + 1)) { display: none; }`;

	/** The widest container at which leaving out all but every `step`th year is still needed. */
	const steps = (room: (labels: number) => number, floor: number) => {
		const found: { step: number; upper: number }[] = [];
		for (let step = 2; step <= count; step++) {
			const upper = room(Math.ceil(count / (step - 1))) - 1;
			if (upper < floor) break;
			found.push({ step, upper });
		}
		return found.map(({ step, upper }, i) => ({
			step,
			upper,
			lower: i + 1 < found.length ? found[i + 1].upper + 1 : floor,
		}));
	};

	const rules: string[] = [];
	// The axis is the whole container, less its padding. A label needs about 36 px.
	for (const { step, upper, lower } of steps((n) => Math.min(980, 16 + n * 36), 160)) {
		const width = lower > 160 ? `(min-width: ${lower}px) and ` : "";
		rules.push(`@container tl ${width}(max-width: ${upper}px) { ${everyNth(step)} }`);
	}
	// In the wide layout 528 px of text columns come first, and a label needs 38 px.
	for (const { step, upper, lower } of steps((n) => 528 + n * 38, 980)) {
		rules.push(
			`@container tl (min-width: ${lower}px) and (max-width: ${upper}px) { ${everyNth(step)} }`
		);
	}
	return rules.join("\n");
}

const areaKeys = Object.keys(areaNames) as Area[];

const carrying = (entries: Entry[], area: Area) =>
	entries.filter((entry) => areasOf(entry).includes(area)).length;

/** The areas that no entry of this group carries, so the group can step aside. */
const without = (entries: Entry[]) =>
	areaKeys.filter((area) => carrying(entries, area) === 0).join(" ");

export interface TimelineProps {
	locale: Locale;
	/** The test page fills these with sample entries. */
	work?: Work[];
	projects?: Project[];
	codeWays?: CodeWay[];
	/** Where the axis ends. The test page moves it years ahead. */
	today?: Date;
}

export function Timeline({
	locale,
	work = realWork,
	projects = realProjects,
	codeWays = realCodeWays,
	today = new Date(),
}: TimelineProps) {
	const months = axisMonths(today);
	const years = axisYears(months);
	const jobs = newest(work, months);
	const made = newest(projects, months);
	const ways = asWritten(codeWays, months);
	const mainCount = projects.filter((project) => project.main).length;

	return (
		<section className="tl" id="timeline" aria-labelledby="tl-title">
			<style>{yearRules(years.length)}</style>
			<TimelineScript />
			<h2 id="tl-title">{say(ui.timeline, locale)}</h2>
			<p className="hint">{say(ui.timelineHint, locale)}</p>
			<fieldset className="filter">
				<legend className="sr">{say(ui.pickArea, locale)}</legend>
				<input
					className="sr"
					type="radio"
					name="area"
					id="area-all"
					value="all"
					defaultChecked
				/>
				<label htmlFor="area-all">{say(ui.allAreas, locale)}</label>
				{areaKeys.map((area) => (
					<Fragment key={area}>
						<input
							className="sr"
							type="radio"
							name="area"
							id={`area-${area}`}
							value={area}
						/>
						<label htmlFor={`area-${area}`}>
							<i className="sw" style={vars({ "--c": `var(--${area})` })} />
							{say(areaNames[area], locale)}{" "}
							<span className="n">
								{carrying(work, area) + carrying(projects, area)}
							</span>
						</label>
					</Fragment>
				))}
			</fieldset>
			<div className="chart" style={vars({ "--months": months })}>
				<div className="axis">
					<button className="closeall" type="button">
						{say(ui.closeAll, locale)}
					</button>
					<div className={`years n${years.length}`} aria-hidden="true">
						{years.map(({ year, month }) => (
							<span key={year} style={vars({ "--m": month })}>
								{year}
							</span>
						))}
					</div>
				</div>
				<div className="guides" />
				<div className="band" hidden />
				<section
					className="group work"
					data-empty={without(work)}
					aria-labelledby="g-work"
				>
					<div className="grouphead">
						<h3 id="g-work">{say(ui.work, locale)}</h3>
					</div>
					<ul className="rows">
						{jobs.map((placed) => (
							<Row
								key={placed.entry.id}
								placed={placed}
								months={months}
								locale={locale}
								color="var(--job-bar)"
							>
								<Details entry={placed.entry} locale={locale} />
							</Row>
						))}
					</ul>
				</section>
				<section
					className="group projects"
					data-empty={without(projects)}
					aria-labelledby="g-projects"
				>
					<div className="grouphead">
						<h3 id="g-projects">{say(ui.projects, locale)}</h3>
						<fieldset className="pick">
							<legend className="sr">{say(ui.pickProjects, locale)}</legend>
							<input
								className="sr"
								type="radio"
								name="show"
								id="show-main"
								defaultChecked
							/>
							<label htmlFor="show-main">
								{fill(say(ui.main, locale), { n: mainCount })}
							</label>
							<input className="sr" type="radio" name="show" id="show-all" />
							<label htmlFor="show-all">
								{fill(say(ui.all, locale), { n: projects.length })}
							</label>
						</fieldset>
						{/* One count per area, of which the chosen area shows its own. */}
						<span className="count" role="status">
							{areaKeys.map((area) => (
								<span key={area} data-area={area}>
									{fill(say(ui.count, locale), {
										n: carrying(projects, area),
										total: projects.length,
									})}
								</span>
							))}
						</span>
					</div>
					<ul className="rows">
						{made.map((placed) => (
							<Row
								key={placed.entry.id}
								placed={placed}
								months={months}
								locale={locale}
								minor={!placed.entry.main}
							>
								<Details entry={placed.entry} locale={locale} />
							</Row>
						))}
					</ul>
					{/*
					 * The same choice as the one beside the heading, for people who
					 * scrolled past it. Labels rather than a button, so that it keeps
					 * working when scripts do not.
					 */}
					{mainCount < projects.length && (
						<>
							<label className="more" htmlFor="show-all">
								{fill(say(ui.showMore, locale), {
									n: projects.length - mainCount,
								})}
							</label>
							<label className="more" htmlFor="show-main">
								{say(ui.showMain, locale)}
							</label>
						</>
					)}
				</section>
				<section className="group code" aria-labelledby="g-code">
					<div className="grouphead">
						<h3 id="g-code">{say(ui.code, locale)}</h3>
					</div>
					<ul className="rows">
						{ways.map((placed) => (
							<Row
								key={placed.entry.id}
								placed={placed}
								months={months}
								locale={locale}
								color="var(--code-bar)"
							>
								<Details entry={placed.entry} locale={locale} />
							</Row>
						))}
					</ul>
				</section>
			</div>
		</section>
	);
}
