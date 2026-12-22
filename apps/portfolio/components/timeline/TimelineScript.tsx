"use client";

import { useEffect } from "react";

/**
 * What the timeline gains once scripts run. Everything here is comfort: the
 * lines open, the filter and the choice of projects all work without it.
 *
 * It works on the rendered page rather than through React state, so the
 * server's HTML stays the one source of what the page says.
 */
export function TimelineScript(): null {
	useEffect(() => {
		const root = document.querySelector<HTMLElement>(".tl");
		const chart = root?.querySelector<HTMLElement>(".chart");
		const band = chart?.querySelector<HTMLElement>(".band");
		const closeAll = chart?.querySelector<HTMLButtonElement>(".closeall");
		if (!root || !chart || !band || !closeAll) return;

		const rows = Array.from(chart.querySelectorAll<HTMLElement>(".row"));
		const months = Number(chart.style.getPropertyValue("--months"));
		const openRows: HTMLElement[] = [];
		const at = (row: HTMLElement, key: string) =>
			Number(row.style.getPropertyValue(key));

		// The band carries the months of one entry across every other line.
		function showBand(row: HTMLElement | null | undefined) {
			const wholeAxis =
				row && at(row, "--e") - at(row, "--s") > months * 0.9;
			if (!row || wholeAxis) {
				band.hidden = true;
				return;
			}
			band.style.setProperty("--s", String(at(row, "--s")));
			band.style.setProperty("--e", String(at(row, "--e")));
			band.hidden = false;
		}
		const rest = () =>
			showBand(
				chart
					.querySelector<HTMLElement>("summary:focus-visible")
					?.closest<HTMLElement>(".row") ?? openRows.at(-1)
			);

		const onOver = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return;
			const row = (event.target as Element).closest<HTMLElement>(".row");
			if (row) showBand(row);
			else rest();
		};
		const onFocus = (event: FocusEvent) => {
			const target = event.target as Element;
			const row = target.closest<HTMLElement>(".row");
			if (row && target.matches(":focus-visible")) showBand(row);
		};
		chart.addEventListener("pointerover", onOver);
		chart.addEventListener("pointerleave", rest);
		chart.addEventListener("focusin", onFocus);

		const showAll = root.querySelector<HTMLInputElement>("#show-all");

		const onToggle = (row: HTMLElement, details: HTMLDetailsElement) => () => {
			const i = openRows.indexOf(row);
			if (i >= 0) openRows.splice(i, 1);
			if (details.open) openRows.push(row);
			closeAll.classList.toggle("on", openRows.length > 1);
			rest();
			// The address follows the line opened last, so it can be shared.
			if (details.open) {
				const id = details.querySelector(".panel")?.id;
				if (id) {
					try {
						history.replaceState(null, "", `#${id}`);
					} catch {
						/* a sandboxed frame will not have it */
					}
				}
			}
		};
		const toggles = rows.map((row) => {
			const details = row.querySelector("details");
			const listener = onToggle(row, details);
			details.addEventListener("toggle", listener);
			return { details, listener };
		});

		const onCloseAll = () => {
			for (const row of [...openRows]) {
				row.querySelector("details").open = false;
			}
		};
		closeAll.addEventListener("click", onCloseAll);

		// An address such as #hugomeet opens that line, even when the first view
		// leaves it out. An address that names nothing opens nothing.
		const openFromAddress = () => {
			const id = decodeURIComponent(location.hash.slice(1));
			const panel = id && document.getElementById(id);
			if (!panel || !panel.matches(".panel")) return;
			const row = panel.closest<HTMLElement>(".row");
			if (row.classList.contains("minor") && showAll) showAll.checked = true;
			panel.closest("details").open = true;
			row.scrollIntoView({ block: "center" });
		};
		openFromAddress();
		addEventListener("hashchange", openFromAddress);

		// The projects that the first view leaves out light up once they appear.
		const all = showAll;
		const minor = rows.filter((row) => row.classList.contains("minor"));
		const flash = () => {
			for (const row of minor) {
				row.classList.add("fresh");
				row.addEventListener(
					"animationend",
					() => row.classList.remove("fresh"),
					{ once: true }
				);
			}
		};
		all?.addEventListener("change", flash);

		return () => {
			chart.removeEventListener("pointerover", onOver);
			chart.removeEventListener("pointerleave", rest);
			chart.removeEventListener("focusin", onFocus);
			closeAll.removeEventListener("click", onCloseAll);
			all?.removeEventListener("change", flash);
			removeEventListener("hashchange", openFromAddress);
			for (const { details, listener } of toggles) {
				details.removeEventListener("toggle", listener);
			}
		};
	}, []);

	return null;
}
