import { Project, ui } from "../../content/entries";
import { Locale, say } from "../../lib/text";
import { Entry, statusOf } from "./line";
import { Marked } from "./Marked";

const isProject = (entry: Entry): entry is Project => "status" in entry;

/**
 * What an entry shows once its line is opened: what it was, how it stands, the
 * links that are public, and a picture when one exists. A project whose
 * repository is private says so and links to no code.
 */
export function Details({ entry, locale }: { entry: Entry; locale: Locale }) {
	const project = isProject(entry) ? entry : null;
	const facts = [
		project && statusOf(project, locale),
		project?.privateCode && say(ui.private, locale),
	]
		.filter(Boolean)
		.map((fact) => `${fact}.`)
		.join(" ");
	const links = project?.links ?? [];
	const pic = project?.pic;

	return (
		<>
			<div className="words">
				<p>
					<Marked text={say(entry.text, locale)} />
				</p>
				{facts && <p className="facts">{facts}</p>}
				{links.length > 0 && (
					<p className="links">
						{links.map((link) => (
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
				)}
			</div>
			{pic && (
				/* eslint-disable-next-line @next/next/no-img-element */
				<img
					className="shot"
					src={`/img/${pic.file}`}
					width={pic.width}
					height={pic.height}
					alt={say(pic.alt, locale)}
					loading="lazy"
				/>
			)}
		</>
	);
}
