/**
 * Just enough of the Chrome DevTools Protocol to ask a real browser where
 * things ended up on the page. It speaks to Chromium over a web socket, with
 * the `ws` package the repository already depends on, so the checks need no
 * browser automation library of their own.
 *
 * Point `CHROMIUM` at a Chromium or Chrome binary if it is not on the PATH.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import WebSocket from "ws";

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

export async function openBrowser({ chromium = process.env.CHROMIUM ?? "chromium" } = {}) {
	const port = 9400 + Math.floor(Math.random() * 500);
	const profile = mkdtempSync(join(tmpdir(), "portfolio-check-"));
	const child = spawn(
		chromium,
		[
			"--headless",
			"--no-sandbox",
			"--disable-gpu",
			"--hide-scrollbars",
			"--force-device-scale-factor=1",
			`--remote-debugging-port=${port}`,
			`--user-data-dir=${profile}`,
			"about:blank",
		],
		{ stdio: "ignore" }
	);
	child.on("error", (error) => {
		console.error(
			`Could not start ${chromium}. Set CHROMIUM to a Chromium or Chrome binary.\n${error.message}`
		);
		process.exit(2);
	});

	let target;
	for (let i = 0; i < 80 && !target; i++) {
		await sleep(250);
		try {
			const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
			target = list.find((t) => t.type === "page");
		} catch {
			/* not listening yet */
		}
	}
	if (!target) throw new Error("Chromium did not start");

	const socket = new WebSocket(target.webSocketDebuggerUrl, {
		maxPayload: 256 * 1024 * 1024,
	});
	await new Promise((ok, no) => {
		socket.once("open", ok);
		socket.once("error", no);
	});

	let id = 0;
	const waiting = new Map();
	socket.on("message", (raw) => {
		const message = JSON.parse(raw);
		const pending = message.id && waiting.get(message.id);
		if (!pending) return;
		waiting.delete(message.id);
		if (message.error) pending.no(new Error(JSON.stringify(message.error)));
		else pending.ok(message.result);
	});
	const send = (method, params = {}) =>
		new Promise((ok, no) => {
			const next = ++id;
			waiting.set(next, { ok, no });
			socket.send(JSON.stringify({ id: next, method, params }));
		});

	await send("Page.enable");
	await send("Runtime.enable");

	return {
		send,
		async at(width, height = 2000) {
			await send("Emulation.setDeviceMetricsOverride", {
				width,
				height,
				deviceScaleFactor: 1,
				mobile: false,
			});
		},
		async go(url) {
			await send("Page.navigate", { url });
			for (let i = 0; i < 100; i++) {
				await sleep(100);
				const { result } = await send("Runtime.evaluate", {
					expression: "document.readyState === 'complete'",
					returnByValue: true,
				});
				if (result.value) break;
			}
			// Text only lands where it belongs once the fonts are the real ones.
			await send("Runtime.evaluate", {
				expression: "document.fonts.ready",
				awaitPromise: true,
			});
			await sleep(200);
		},
		async run(body) {
			const { result, exceptionDetails } = await send("Runtime.evaluate", {
				expression: `(async () => { ${body} })()`,
				returnByValue: true,
				awaitPromise: true,
			});
			if (exceptionDetails) {
				throw new Error(exceptionDetails.exception?.description ?? "page script failed");
			}
			return result.value;
		},
		close() {
			socket.close();
			child.kill();
			try {
				rmSync(profile, { recursive: true, force: true });
			} catch {
				/* the profile is a temporary directory anyway */
			}
		},
	};
}
