import { Fragment } from "react";

import { Stat } from "../../content/entries";
import { Locale, say } from "../../lib/text";
import { Numbers as Cached, total } from "../../lib/stats";

/**
 * A public number with the place it comes from: "12,975 installs on the VS Code
 * Marketplace", where the source is the link. Each `{part}` of the sentence
 * becomes the link at the same place, so a visitor can go and check it.
 *
 * A number that has never been fetched is left out entirely, because a zero
 * would read as a real number.
 */
export function Counted({
	stats,
	numbers,
	locale,
}: {
	stats: Stat[] | undefined;
	numbers: Cached;
	locale: Locale;
}) {
	const shown = (stats ?? [])
		.map((stat) => ({ stat, value: total(stat, numbers) }))
		.filter((row): row is { stat: Stat; value: number } => row.value !== null);
	if (shown.length === 0) return null;

	return (
		<ul className="nums">
			{shown.map(({ stat, value }) => (
				<li key={say(stat.kind, locale)}>
					<b>{value.toLocaleString(locale === "fr" ? "fr-FR" : "en-US")}</b>
					<span>
						<Sourced text={say(stat.label, locale)} urls={stat.urls} />
					</span>
				</li>
			))}
		</ul>
	);
}

function Sourced({ text, urls }: { text: string; urls: string[] }) {
	let link = -1;
	return (
		<>
			{text.split(/(\{[^}]*\})/).map((part, i) => {
				if (!part.startsWith("{")) return <Fragment key={i}>{part}</Fragment>;
				link += 1;
				const url = urls[link];
				const words = part.slice(1, -1);
				return url ? (
					<a key={i} href={url} target="_blank" rel="noopener">
						{words}
					</a>
				) : (
					<Fragment key={i}>{words}</Fragment>
				);
			})}
		</>
	);
}
