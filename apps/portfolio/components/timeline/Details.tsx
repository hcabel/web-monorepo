import { Project, ui, Work } from "../../content/entries";
import { Locale, say } from "../../lib/text";
import { Entry, statusOf } from "./line";
import { Marked } from "./Marked";
import { Viewer } from "./Viewer";

const isProject = (entry: Entry): entry is Project => "status" in entry;
const asWork = (entry: Entry): Work | null =>
	"internship" in entry ? (entry as Work) : null;

/**
 * What an entry shows once its line is opened: what it was, how it stands, the
 * links that are public, and a picture when one exists. Three projects have a
 * model as well, which the picture introduces and which loads only once someone
 * asks for it. A project whose repository is private says so and links to no
 * code.
 */
export function Details({ entry, locale }: { entry: Entry; locale: Locale }) {
	const project = isProject(entry) ? entry : null;
	const job = asWork(entry);
	const facts = [
		project && statusOf(project, locale),
		project?.privateCode && say(ui.private, locale),
		job?.internship &&
			job.internshipWhen &&
			`${say(ui.internship, locale)}, ${say(job.internshipWhen, locale)}`,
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
				<Viewer
					pic={pic}
					scene={project?.scene}
					locale={locale}
					name={say(entry.name, locale)}
				/>
			)}
			{!pic && project?.picToCome && (
				<p className="tocome">{say(ui.picToCome, locale)}</p>
			)}
		</>
	);
}
