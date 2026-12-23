import {
	areaNames,
	contactLinks,
	Contributed,
	Highlighted,
	ui,
} from "../../content/entries";
import { Numbers as Cached } from "../../lib/stats";
import { fill, Locale, say } from "../../lib/text";
import { whenOf } from "./line";
import { Marked } from "./Marked";
import { Counted } from "./Numbers";
import { Viewer } from "./Viewer";

/**
 * Under the wall, in this order: the few projects with numbers anyone can
 * check, the changes merged into other people's projects, and where to write.
 * The highlights are not equal — the first has the strongest numbers and the
 * larger picture — and every one of them reads the same entry as its line.
 */
export function Highlights({
	projects,
	numbers,
	locale,
}: {
	projects: Highlighted[];
	numbers: Cached;
	locale: Locale;
}) {
	return (
		<section className="part" id="highlights" aria-labelledby="h-title">
			<h2 id="h-title">{say(ui.highlights, locale)}</h2>
			{/*
			 * The name comes before the picture, so that "See it in 3D" is never
			 * read before the thing it would show — which is what the one-column
			 * layout did when the figure came first.
			 */}
			<ul className="hls">
				{projects.map((project) => (
					<li className="hl" key={project.id}>
						<div className="hhead">
							<h3>
								<a href={`#${project.id}`}>
									<Marked text={say(project.name, locale)} />
								</a>
							</h3>
							<p className="meta">
								<i className="sw" style={{ "--c": `var(--${project.areas[0]})` } as never} />
								{say(areaNames[project.areas[0]], locale)}
								<span>{whenOf(project, locale)}</span>
							</p>
						</div>
						{project.pic && (
							<Viewer
								pic={project.pic}
								scene={project.scene}
								locale={locale}
								name={say(project.name, locale)}
							/>
						)}
						<div className="hbody">
							<p className="what">
								<Marked text={say(project.highlight.text, locale)} />
							</p>
							<Counted stats={project.stats} numbers={numbers} locale={locale} />
							{project.highlight.link && (
								<p className="links">
									<a
										href={say(project.highlight.link.url, locale)}
										target="_blank"
										rel="noopener"
									>
										{say(project.highlight.link.label, locale)}
									</a>
								</p>
							)}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}

export function OpenSourceList({
	projects,
	locale,
}: {
	projects: Contributed[];
	locale: Locale;
}) {
	return (
		<section className="part" id="opensource" aria-labelledby="o-title">
			<h2 id="o-title">{say(ui.openSource, locale)}</h2>
			<p className="hint">{say(ui.openSourceHint, locale)}</p>
			<ul className="ossl">
				{projects.map((project) => (
					<li key={project.id}>
						<p className="who">
							<a className="name" href={`#${project.id}`}>
								<Marked text={say(project.name, locale)} />
							</a>
							<span>
								<Marked
									text={say(project.contribution.about ?? project.role, locale)}
								/>
							</span>
						</p>
						<p>
							<Marked
								text={say(project.contribution.text ?? project.text, locale)}
							/>
						</p>
						<p className="proof">
							<a href={project.contribution.url} target="_blank" rel="noopener">
								{project.contribution.merged === 1
									? say(ui.mergedOne, locale)
									: fill(say(ui.merged, locale), {
											n: project.contribution.merged,
									  })}
							</a>
							<span>{say(project.when, locale)}</span>
						</p>
					</li>
				))}
			</ul>
		</section>
	);
}

export function Contact({ locale }: { locale: Locale }) {
	const [mail, ...rest] = contactLinks;
	return (
		<section className="end" id="contact" aria-labelledby="c-title">
			<h2 id="c-title">{say(ui.contact, locale)}</h2>
			<p className="hint">{say(ui.contactHint, locale)}</p>
			<p className="mail">
				<a href={say(mail.url, locale)}>{say(mail.label, locale)}</a>
			</p>
			<p className="contact">
				{rest.map((link) => (
					<a
						key={say(link.url, locale)}
						href={say(link.url, locale)}
						target="_blank"
						rel="noopener"
					>
						{say(link.label, locale)}
					</a>
				))}
			</p>
		</section>
	);
}
