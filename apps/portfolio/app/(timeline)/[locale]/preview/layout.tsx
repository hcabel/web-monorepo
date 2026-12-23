import { Archivo } from "next/font/google";

import "Components/timeline/timeline.css";

import { Locale } from "Lib/text";

/*
 * One face, at four weights: the wall needs a display weight for the name, a
 * semibold that stays readable at 13px on a coloured bar, and tabular figures
 * on the axis. It is served from the site, so the page asks Google for nothing.
 */
const text = Archivo({
	subsets: ["latin"],
	weight: ["400", "600", "700", "900"],
	variable: "--font-text",
	display: "swap",
});

export interface PreviewLayoutProps {
	children: React.ReactNode;
	params: { locale: Locale };
}

export default function PreviewLayout(props: PreviewLayoutProps) {
	return (
		<html lang={props.params.locale} className={text.variable}>
			<body>{props.children}</body>
		</html>
	);
}
