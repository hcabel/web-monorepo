import { CSSProperties, Fragment, ReactNode } from "react";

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
import {
	asWritten,
	axisMonths,
	axisYears,
	newest,
	packed,
	Placed,
} from "../../lib/timeline";
import { Details } from "./Details";
import { Entry, areasOf, isContribution } from "./line";
import { layoutFor, Row, Seg } from "./Row";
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
	// Narrow layout: the axis is the whole container. A label needs about 36 px.
	for (const { step, upper, lower } of steps((n) => 16 + n * 36, 200)) {
		const width = lower > 200 ? `(min-width: ${lower}px) and ` : "";
		rules.push(`@container tl ${width}(max-width: ${upper}px) { ${everyNth(step)} }`);
	}
	// Wide layout: a 150 px column of names comes first, and a label needs 38 px.
	for (const { step, upper, lower } of steps((n) => 150 + n * 38, 900)) {
		rules.push(
			`@container tl (min-width: ${lower}px) and (max-width: ${upper}px) { ${everyNth(step)} }`
		);
	}
	return rules.join("\n");
}

const areaKeys = Object.keys(areaNames) as Area[];

const carrying = (entries: Entry[], area: Area) =>
	entries.filter((entry) => areasOf(entry).includes(area)).length;

/** The areas that no entry of this line carries, so the line can step aside. */
const without = (entries: Entry[]) =>
	areaKeys.filter((area) => carrying(entries, area) === 0).join(" ");

/**
 * One lane of the wall. Its entries share the axis and step down a line only
 * where they would collide, so school stays one row and the four ways of
 * writing code, which all run at once, get four.
 */
function Lane({
	id,
	title,
	note,
	placed,
	months,
	locale,
	color,
	roles,
	thin,
	detail,
}: {
	id: string;
	title: string;
	note?: string;
	placed: Placed<Entry>[];
	months: number;
	locale: Locale;
	color?: string;
	/** The few words after the name are worth a margin here. Work and school. */
	roles?: boolean;
	/** Drawn as thin rules that stay quiet, so no name sits on one. */
	thin?: boolean;
	detail: (entry: Entry) => ReactNode;
}) {
	const layouts = placed.map((entry) =>
		layoutFor(entry, months, locale, { lean: true, withRole: roles, outside: thin })
	);
	const rows = packed(layouts);
	const lines = Math.max(1, ...rows.map((row) => row + 1));
	/*
	 * How many lines the lane needs once a single area is chosen. Without this
	 * the lane keeps the height of the rows it just hid, and choosing an area
	 * leaves holes instead of a shorter wall.
	 */
	const perArea = Object.fromEntries(
		areaKeys.map((area) => {
			const kept = layouts.filter((layout, i) =>
				areasOf(placed[i].entry).includes(area)
			);
			return [`--rows-${area}`, kept.length ? Math.max(...packed(kept)) + 1 : 0];
		})
	);
	return (
		<li
			className={`lane${thin ? " thin" : ""}`}
			data-empty={without(placed.map((p) => p.entry))}
			style={vars({ "--rows-all": lines, ...perArea })}
		>
			<h3 className="nm" id={id}>
				{title}
				{note && <span>{note}</span>}
			</h3>
			<div className="lt">
				{placed.map((entry, i) => (
					<Seg
						key={entry.entry.id}
						placed={entry}
						months={months}
						locale={locale}
						layout={layouts[i]}
						row={rows[i]}
						color={color}
					>
						{detail(entry.entry)}
					</Seg>
				))}
			</div>
		</li>
	);
}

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

	// Work and school are two lines; contributions are a third, so no entry of
	// the wall is drawn twice.
	const jobs = newest(work.filter((entry) => !entry.school), months);
	const school = newest(work.filter((entry) => entry.school), months);
	const merged = projects.filter(isContribution);
	const own = projects.filter((project) => !isContribution(project));
	const made = newest(own, months);
	const oss = newest(merged, months);
	const ways = asWritten(codeWays, months);
	const mainCount = own.filter((project) => project.main).length;
	const total = work.length + projects.length + codeWays.length;

	const detail = (entry: Entry) => <Details entry={entry} locale={locale} />;

	return (
		<section className="tl" id="timeline" aria-labelledby="tl-title">
			<style>{yearRules(years.length)}</style>
			<TimelineScript />
			<h2 className="sr" id="tl-title">
				{say(ui.timeline, locale)}
			</h2>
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
				<label htmlFor="area-all">
					{say(ui.allAreas, locale)}
					<span className="n">
						{fill(say(ui.entries, locale), { n: total })}
					</span>
				</label>
				{/*
				 * No count on an area: an entry can sit in several of them, so six
				 * counts beside one total would be six numbers that do not add up to
				 * it. The total is stated once, on "all areas".
				 */}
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
							{say(areaNames[area], locale)}
						</label>
					</Fragment>
				))}
			</fieldset>

			{/*
			 * What a line does, and what the three marks on the wall mean. Both are
			 * things the bars cannot say about themselves.
			 */}
			<p className="tlhint">
				{say(ui.timelineHint, locale)}
				<span className="key">
					<span>
						<i className="k hatch" aria-hidden="true" />
						{say(ui.internship, locale)}
					</span>
					<span>
						<i className="k ring" aria-hidden="true" />
						{say(ui.markMerged, locale)}
					</span>
					<span>
						<i className="k fade" aria-hidden="true" />
						{say(ui.markUnsure, locale)}
					</span>
				</span>
			</p>

			<div className="chart" style={vars({ "--months": months })}>
				<div className="axis">
					<span className="axlab">{say(ui.axisLabel, locale)}</span>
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

				<ul className="lanes">
					{/*
					 * Work and school keep the title beside the name: a company without
					 * the job done there is the one thing on this page nobody can work
					 * out from the axis. It costs these two lanes a row or two.
					 */}
					<Lane
						id="g-work"
						title={say(ui.work, locale)}
						placed={jobs}
						months={months}
						locale={locale}
						roles
						detail={detail}
					/>
					<Lane
						id="g-school"
						title={say(ui.school, locale)}
						placed={school}
						months={months}
						locale={locale}
						roles
						detail={detail}
					/>
				</ul>

				<section className="group projects" data-empty={without(own)} aria-labelledby="g-projects">
					<div className="grouphead">
						<h3 className="nm" id="g-projects">
							{say(ui.projects, locale)}
						</h3>
						<fieldset className="pick">
							<legend className="sr">{say(ui.pickProjects, locale)}</legend>
							<input className="sr" type="radio" name="show" id="show-main" defaultChecked />
							<label htmlFor="show-main">
								{fill(say(ui.main, locale), { n: mainCount })}
							</label>
							<input className="sr" type="radio" name="show" id="show-all" />
							<label htmlFor="show-all">
								{fill(say(ui.all, locale), { n: own.length })}
							</label>
						</fieldset>
						{/* One count per area, of which the chosen area shows its own. */}
						<span className="count" role="status">
							{areaKeys.map((area) => (
								<span key={area} data-area={area}>
									{fill(say(ui.count, locale), {
										n: carrying(own, area),
										total: own.length,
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
								layout={layoutFor(placed, months, locale, {
									outside: placed.entry.quiet,
								})}
								minor={!placed.entry.main}
								quiet={placed.entry.quiet}
							>
								{detail(placed.entry)}
							</Row>
						))}
					</ul>
					{/*
					 * The same choice as the one beside the heading, for people who
					 * scrolled past it. Labels rather than a button, so that it keeps
					 * working when scripts do not.
					 */}
					{mainCount < own.length && (
						<>
							<label className="more" htmlFor="show-all">
								{fill(say(ui.showMore, locale), { n: own.length - mainCount })}
							</label>
							<label className="more" htmlFor="show-main">
								{say(ui.showMain, locale)}
							</label>
						</>
					)}
				</section>

				<ul className="lanes">
					<Lane
						id="g-oss"
						title={say(ui.openSource, locale)}
						placed={oss}
						months={months}
						locale={locale}
						detail={detail}
					/>
					<Lane
						id="g-code"
						title={say(ui.code, locale)}
						placed={ways}
						months={months}
						locale={locale}
						color="var(--code-bar)"
						thin
						detail={detail}
					/>
				</ul>
			</div>
		</section>
	);
}
