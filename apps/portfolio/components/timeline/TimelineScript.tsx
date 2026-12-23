"use client";

import { useEffect } from "react";

/**
 * What the wall gains once scripts run. Everything here is comfort: the lines
 * open, the filter and the choice of projects all work without it.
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

		// A line is either a project on its own row or one entry of a shared lane.
		const lines = Array.from(chart.querySelectorAll<HTMLElement>(".row, .seg"));
		const months = Number(chart.style.getPropertyValue("--months"));
		const open: HTMLElement[] = [];
		const at = (line: HTMLElement, key: string) =>
			Number(line.style.getPropertyValue(key));

		// The band carries the months of one entry across every other line.
		function showBand(line: HTMLElement | null | undefined) {
			const wholeAxis = line && at(line, "--e") - at(line, "--s") > months * 0.9;
			if (!line || wholeAxis) {
				band.hidden = true;
				return;
			}
			band.style.setProperty("--s", String(at(line, "--s")));
			band.style.setProperty("--e", String(at(line, "--e")));
			band.hidden = false;
		}
		const rest = () =>
			showBand(
				chart
					.querySelector<HTMLElement>("summary:focus-visible")
					?.closest<HTMLElement>(".row, .seg") ?? open.at(-1)
			);

		const onOver = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return;
			const line = (event.target as Element).closest<HTMLElement>(".row, .seg");
			if (line) showBand(line);
			else rest();
		};
		const onFocus = (event: FocusEvent) => {
			const target = event.target as Element;
			const line = target.closest<HTMLElement>(".row, .seg");
			if (line && target.matches(":focus-visible")) showBand(line);
		};
		chart.addEventListener("pointerover", onOver);
		chart.addEventListener("pointerleave", rest);
		chart.addEventListener("focusin", onFocus);

		const showAll = root.querySelector<HTMLInputElement>("#show-all");

		const onToggle = (line: HTMLElement, details: HTMLDetailsElement) => () => {
			const i = open.indexOf(line);
			if (i >= 0) open.splice(i, 1);
			if (details.open) open.push(line);
			closeAll.classList.toggle("on", open.length > 1);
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
		const toggles = lines.map((line) => {
			const details =
				line instanceof HTMLDetailsElement ? line : line.querySelector("details");
			const listener = onToggle(line, details);
			details.addEventListener("toggle", listener);
			return { details, listener };
		});

		const onCloseAll = () => {
			for (const line of [...open]) {
				const details =
					line instanceof HTMLDetailsElement ? line : line.querySelector("details");
				details.open = false;
			}
		};
		closeAll.addEventListener("click", onCloseAll);

		// An address such as #hugomeet opens that line, even when the first view
		// leaves it out. An address that names nothing opens nothing.
		const openFromAddress = () => {
			const id = decodeURIComponent(location.hash.slice(1));
			const panel = id && document.getElementById(id);
			if (!panel || !panel.matches(".panel")) return;
			const line = panel.closest<HTMLElement>(".row, .seg");
			if (line.classList.contains("minor") && showAll) showAll.checked = true;
			panel.closest("details").open = true;
			line.scrollIntoView({ block: "center" });
		};
		openFromAddress();
		addEventListener("hashchange", openFromAddress);

		// The other language opens on the same entry.
		const lang = document.querySelector<HTMLAnchorElement>(".nav .lang");
		const base = lang?.getAttribute("href") ?? "";
		const keepEntry = () => {
			if (lang) lang.href = base + location.hash;
		};
		keepEntry();
		addEventListener("hashchange", keepEntry);

		// The projects that the first view leaves out light up once they appear.
		const minor = lines.filter((line) => line.classList.contains("minor"));
		const flash = () => {
			for (const line of minor) {
				line.classList.add("fresh");
				line.addEventListener(
					"animationend",
					() => line.classList.remove("fresh"),
					{ once: true }
				);
			}
		};
		showAll?.addEventListener("change", flash);

		return () => {
			chart.removeEventListener("pointerover", onOver);
			chart.removeEventListener("pointerleave", rest);
			chart.removeEventListener("focusin", onFocus);
			closeAll.removeEventListener("click", onCloseAll);
			showAll?.removeEventListener("change", flash);
			removeEventListener("hashchange", openFromAddress);
			removeEventListener("hashchange", keepEntry);
			for (const { details, listener } of toggles) {
				details.removeEventListener("toggle", listener);
			}
		};
	}, []);

	return null;
}
