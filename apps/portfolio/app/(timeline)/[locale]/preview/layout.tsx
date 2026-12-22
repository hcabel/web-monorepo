import { Lato, League_Spartan } from "next/font/google";

import "Components/timeline/timeline.css";

import { Locale } from "Lib/text";

// Both fonts are served from the site, so the page asks Google for nothing.
const head = League_Spartan({
	subsets: ["latin"],
	weight: ["500", "600", "700"],
	variable: "--font-head",
	display: "swap",
});
const text = Lato({
	subsets: ["latin"],
	weight: ["400", "700"],
	variable: "--font-text",
	display: "swap",
});

export interface PreviewLayoutProps {
	children: React.ReactNode;
	params: { locale: Locale };
}

export default function PreviewLayout(props: PreviewLayoutProps) {
	return (
		<html
			lang={props.params.locale}
			className={`${head.variable} ${text.variable}`}
		>
			<body>{props.children}</body>
		</html>
	);
}
