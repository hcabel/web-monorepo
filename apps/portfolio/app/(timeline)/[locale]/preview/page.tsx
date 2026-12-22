import type { Metadata } from "next";

import { Timeline } from "Components/timeline/Timeline";
import { Locale } from "Lib/text";

/** Nothing links here while the new page is built beside the old one. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export interface PreviewPageProps {
	params: { locale: Locale };
}

export default function PreviewPage(props: PreviewPageProps) {
	return (
		<main className="wrap">
			<Timeline locale={props.params.locale} />
		</main>
	);
}

export function generateStaticParams() {
	return [{ locale: "en" }, { locale: "fr" }];
}

export const revalidate = 60 * 60 * 24; /* each day */
