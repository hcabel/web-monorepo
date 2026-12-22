import type { Text } from "../content/entries";

export type Locale = "en" | "fr";

/** A text in one language. Some words are written the same in both. */
export function say(text: Text, locale: Locale): string {
	return typeof text === "string" ? text : text[locale];
}

/** Puts the numbers of a sentence in: `fill("Main {n}", { n: 9 })`. */
export function fill(text: string, values: Record<string, string | number>) {
	return text.replace(/\{(\w+)\}/g, (whole, key) =>
		key in values ? String(values[key]) : whole
	);
}
