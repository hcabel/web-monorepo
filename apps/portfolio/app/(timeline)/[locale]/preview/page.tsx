import type { Metadata } from "next";

import { Contact, Highlights, OpenSourceList } from "Components/timeline/Below";
import { Masthead } from "Components/timeline/Masthead";
import { Timeline } from "Components/timeline/Timeline";
import { contributions, highlights, projects } from "Content/entries";
import { readNumbers, sourcesOf } from "Lib/stats";
import { Locale } from "Lib/text";
import { axisMonths } from "Lib/timeline";

/** Nothing links here while the new page is built beside the old one. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export interface PreviewPageProps {
	params: { locale: Locale };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
	const today = new Date();
	const months = axisMonths(today);
	// One read of the cached numbers for the whole page.
	const numbers = await readNumbers(
		sourcesOf(projects.map((project) => project.stats))
	);

	return (
		<div className="wrap">
			<Masthead
				locale={params.locale}
				years={Math.round(months / 12)}
				path="/preview"
			/>
			<main>
				<Timeline locale={params.locale} today={today} />
				<Highlights
					projects={highlights}
					numbers={numbers}
					locale={params.locale}
				/>
				<OpenSourceList projects={contributions} locale={params.locale} />
			</main>
			<Contact locale={params.locale} />
		</div>
	);
}

export function generateStaticParams() {
	return [{ locale: "en" }, { locale: "fr" }];
}

export const revalidate = 60 * 60 * 24; /* each day */
