import type { Metadata } from "next";

import { Timeline } from "Components/timeline/Timeline";
import {
	SAMPLE_PROJECTS,
	SAMPLE_YEARS,
	sampleCodeWays,
	sampleProjects,
	sampleToday,
	sampleWork,
} from "Lib/sample";
import { Locale } from "Lib/text";

/**
 * The timeline as it would look years from now: forty projects over fifteen
 * years. `apps/portfolio/tools/check-layout.mjs` reads this page to see that
 * no text has started to overlap anything.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export interface SamplePageProps {
	params: { locale: Locale };
}

export default function SamplePage(props: SamplePageProps) {
	return (
		<main className="wrap">
			<p className="hint">
				{`A test page, not part of the site: ${SAMPLE_PROJECTS} projects over ${SAMPLE_YEARS} years.`}
			</p>
			<Timeline
				locale={props.params.locale}
				work={sampleWork}
				projects={sampleProjects}
				codeWays={sampleCodeWays}
				today={sampleToday}
			/>
		</main>
	);
}

export function generateStaticParams() {
	return [{ locale: "en" }, { locale: "fr" }];
}
