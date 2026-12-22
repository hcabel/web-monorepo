import { Fragment } from "react";

/**
 * The content files write two marks inside their sentences, as Markdown does:
 * `*a title*` for a title and `` `code` `` for code. Nothing else is marked.
 *
 * A title in the other language starts with its two letters, as in
 * `*fr:Architecte en technologie du numérique*`, so that a screen reader
 * reading the English page pronounces it in French.
 */
export function Marked({ text }: { text: string }) {
	const parts = text.split(/(\*[^*]+\*|`[^`]+`)/g);
	return (
		<>
			{parts.map((part, i) => {
				const inside = part.slice(1, -1);
				if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
					const spoken = inside.match(/^([a-z]{2}):([\s\S]+)$/);
					if (spoken) {
						return (
							<i key={i} lang={spoken[1]}>
								{spoken[2]}
							</i>
						);
					}
					return <i key={i}>{inside}</i>;
				}
				if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
					return <code key={i}>{inside}</code>;
				}
				return <Fragment key={i}>{part}</Fragment>;
			})}
		</>
	);
}
