import { contactLinks, ui } from "../../content/entries";
import { Locale, say } from "../../lib/text";

const other = (locale: Locale): Locale => (locale === "en" ? "fr" : "en");
const otherName = { en: "English", fr: "Français" };

export interface MastheadProps {
	locale: Locale;
	/** How many years of writing code the axis covers. */
	years: number;
	/** The address of this page, so the other language can point at it. */
	path: string;
}

/**
 * The top of the page: the name at the size of the wall it sits on, with the
 * first year rule running through it, and the address to write to. The link to
 * the other language keeps whatever entry is open, which the script adds to it.
 */
export function Masthead({ locale, years, path }: MastheadProps) {
	const mail = contactLinks[0];
	return (
		<header className="mast">
			{/* The wall is 24 lines deep, so the keyboard needs a way past the head. */}
			<a className="skip" href="#timeline">
				{say(ui.skip, locale)}
			</a>
			{/*
			 * The three jumps are one group, so that a phone can drop them to their
			 * own line and keep the address on the first one, where it is the thing
			 * worth reaching.
			 */}
			<nav className="nav" aria-label={say(ui.menu, locale)}>
				<span className="jump">
					<a href="#timeline">{say(ui.timeline, locale)}</a>
					<a href="#highlights">{say(ui.highlights, locale)}</a>
					<a href="#opensource">{say(ui.openSource, locale)}</a>
				</span>
				<a className="lang" href={`/${other(locale)}${path}`} hrefLang={other(locale)}>
					{otherName[other(locale)]}
				</a>
				<a className="mail" href={say(mail.url, locale)}>
					{say(mail.label, locale)}
				</a>
			</nav>
			{/* The first year rule runs behind the name, which is the page's threshold. */}
			<h1>
				Hugo Cabel
				<span className="rule" aria-hidden="true" />
			</h1>
			<div className="meta">
				<p className="role">{say(ui.job, locale)}</p>
				<p className="intro">{say(ui.intro, locale)}</p>
				<p className="howlong">
					<b>{years}</b>
					<span>{say(ui.years, locale)}</span>
				</p>
			</div>
		</header>
	);
}
