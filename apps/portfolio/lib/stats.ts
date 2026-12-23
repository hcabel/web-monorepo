import { Routes } from "@hcabel/bridges/CachingApi";

import { Stat, StatSource } from "../content/entries";

/**
 * The public numbers, read once for the whole page from `apps/caching-api`.
 *
 * A number that has never been fetched is absent, never zero: the cache starts
 * empty, and a zero on the page would be a claim nobody can check. A failed
 * read is the same thing, so the page keeps working when the API does not.
 */
export type Numbers = Map<string, number>;

const key = ({ project, platform, name }: StatSource) =>
	`${project}|${platform}|${name}`;

export async function readNumbers(sources: StatSource[]): Promise<Numbers> {
	const found: Numbers = new Map();
	const projects = [...new Set(sources.map((source) => source.project))];
	await Promise.all(
		projects.map(async (project) => {
			try {
				const stats = await Routes.get_project_stats(project, {
					next: { revalidate: 60 * 60 * 24 },
				} as RequestInit);
				for (const [platform, list] of Object.entries(stats ?? {})) {
					for (const stat of list ?? []) {
						const name =
							typeof stat.name === "string" ? stat.name : stat.name?.en;
						if (name && typeof stat.value === "number") {
							found.set(`${project}|${platform}|${name}`, stat.value);
						}
					}
				}
			} catch {
				/* Nothing to add. The numbers of this project stay absent. */
			}
		})
	);
	return found;
}

/** Every source a page needs, so the whole page reads the API once. */
export const sourcesOf = (stats: (Stat[] | undefined)[]): StatSource[] =>
	stats.flatMap((list) => list ?? []).flatMap((stat) => stat.sources);

/** A stat's sources added up, or null when none of them has ever been fetched. */
export function total(stat: Stat, numbers: Numbers): number | null {
	const values = stat.sources
		.map((source) => numbers.get(key(source)))
		.filter((value): value is number => typeof value === "number");
	return values.length ? values.reduce((sum, value) => sum + value, 0) : null;
}
