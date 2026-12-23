"use client";

import { useEffect, useRef, useState } from "react";

import { Picture, SceneModel, ui } from "../../content/entries";
import { Locale, say } from "../../lib/text";

type State = "picture" | "loading" | "model" | "failed";

const canWebGL = () => {
	try {
		const probe = document.createElement("canvas");
		return Boolean(
			probe.getContext("webgl2") ?? probe.getContext("webgl")
		);
	} catch {
		return false;
	}
};

export interface ViewerProps {
	pic: Picture;
	scene?: SceneModel;
	locale: Locale;
	name: string;
}

/**
 * The picture of a project, and for three of them the model it was made from.
 * The picture is the page: it is in the HTML, it carries the same information,
 * and it is what stays when WebGL is missing, fails or loses its context.
 * Nothing of three.js is fetched until someone asks for the model, and
 * everything it made is given back when they leave it.
 */
export function Viewer({ pic, scene, locale, name }: ViewerProps) {
	const [state, setState] = useState<State>("picture");
	const [offered, setOffered] = useState(false);
	const holder = useRef<HTMLDivElement>(null);
	const stop = useRef<(() => void) | null>(null);

	// Offered only where it can work, and only after hydration, so the HTML the
	// server sent never promises something the browser cannot do.
	useEffect(() => {
		if (scene) setOffered(canWebGL());
	}, [scene]);

	useEffect(() => () => stop.current?.(), []);

	async function show() {
		if (!scene || !holder.current) return;
		setState("loading");
		try {
			const [THREE, { GLTFLoader }, { DRACOLoader }] = await Promise.all([
				import("three"),
				import("three/examples/jsm/loaders/GLTFLoader"),
				import("three/examples/jsm/loaders/DRACOLoader"),
			]);

			const draco = new DRACOLoader();
			draco.setDecoderPath("/draco/");
			const loader = new GLTFLoader();
			loader.setDRACOLoader(draco);
			const [gltf, atlas] = await Promise.all([
				loader.loadAsync(`/3dScenes/${scene.file}`),
				new THREE.TextureLoader().loadAsync(`/3dScenes/${scene.texture}`),
			]);

			// These models carry no material: one unlit atlas is laid over every
			// mesh, which is how they were made and why the scene needs no lights.
			atlas.flipY = false;
			atlas.encoding = THREE.sRGBEncoding;
			const skin = new THREE.MeshBasicMaterial({ map: atlas });
			gltf.scene.traverse((node) => {
				if ((node as THREE.Mesh).isMesh) (node as THREE.Mesh).material = skin;
			});

			const stage = holder.current;
			if (!stage) return;
			const canvas = document.createElement("canvas");
			canvas.className = "gl";
			stage.appendChild(canvas);

			const renderer = new THREE.WebGLRenderer({
				canvas,
				antialias: true,
				alpha: true,
				powerPreference: "low-power",
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.outputEncoding = THREE.sRGBEncoding;

			const world = new THREE.Scene();
			world.add(gltf.scene);

			const camera = new THREE.PerspectiveCamera(42, 1, 0.01, 2000);
			// Framed on the box rather than its sphere: these scenes are wide and
			// flat, and a sphere's half-diagonal would push the camera far enough
			// back to leave the model a speck in the middle of the frame.
			const bounds = new THREE.Box3().setFromObject(gltf.scene);
			const size = bounds.getSize(new THREE.Vector3());
			const middle = bounds.getCenter(new THREE.Vector3());
			const half = Math.tan((camera.fov * Math.PI) / 360);
			const zoom = scene.zoom ?? 1.15;
			let far = 1;
			const fit = (aspect: number) => {
				const tall = size.y / 2 / half;
				const wide = Math.max(size.x, size.z) / 2 / half / Math.max(aspect, 0.1);
				far = Math.max(tall, wide) * zoom;
			};
			const elev = Math.asin(Math.min(0.9, Math.max(0, scene.height ?? 0.25)));

			const calm = matchMedia("(prefers-reduced-motion: reduce)");
			let angle = 0;
			let px = 0;
			let py = 0;
			let wantX = 0;
			let wantY = 0;
			let last = performance.now();
			let frame = 0;
			let running = true;

			const draw = (now: number) => {
				const dt = Math.min(0.05, (now - last) / 1000);
				last = now;
				if (!calm.matches) angle += dt * 0.16;
				px += (wantX - px) * Math.min(1, dt * 6);
				py += (wantY - py) * Math.min(1, dt * 6);
				const a = angle + px * 0.6;
				const e = Math.max(-0.4, Math.min(1.2, elev + py * 0.35));
				camera.position.set(
					middle.x + far * Math.cos(a) * Math.cos(e),
					middle.y + far * Math.sin(e),
					middle.z + far * Math.sin(a) * Math.cos(e)
				);
				camera.lookAt(middle);
				renderer.render(world, camera);
				if (running) frame = requestAnimationFrame(draw);
			};

			const resize = () => {
				const { clientWidth: w, clientHeight: h } = stage;
				if (!w || !h) return;
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
				fit(camera.aspect);
			};
			const sized = new ResizeObserver(resize);
			sized.observe(stage);
			resize();

			const run = (on: boolean) => {
				if (on === running) return;
				running = on;
				if (on) {
					last = performance.now();
					frame = requestAnimationFrame(draw);
				} else cancelAnimationFrame(frame);
			};
			// Nothing is drawn while the model is scrolled away or the tab is hidden.
			const seen = new IntersectionObserver(
				([entry]) => run(entry.isIntersecting && !document.hidden),
				{ threshold: 0.01 }
			);
			seen.observe(stage);
			const onHidden = () => run(!document.hidden);
			document.addEventListener("visibilitychange", onHidden);

			const onMove = (event: PointerEvent) => {
				const rect = stage.getBoundingClientRect();
				wantX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
				wantY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
			};
			const onLeave = () => {
				wantX = 0;
				wantY = 0;
			};
			stage.addEventListener("pointermove", onMove);
			stage.addEventListener("pointerleave", onLeave);

			const onLost = (event: Event) => {
				event.preventDefault();
				run(false);
				setState("failed");
			};
			canvas.addEventListener("webglcontextlost", onLost);

			stop.current = () => {
				running = false;
				cancelAnimationFrame(frame);
				sized.disconnect();
				seen.disconnect();
				document.removeEventListener("visibilitychange", onHidden);
				stage.removeEventListener("pointermove", onMove);
				stage.removeEventListener("pointerleave", onLeave);
				canvas.removeEventListener("webglcontextlost", onLost);
				world.traverse((node) => {
					const mesh = node as { geometry?: { dispose(): void }; material?: unknown };
					mesh.geometry?.dispose();
					const materials = Array.isArray(mesh.material)
						? mesh.material
						: mesh.material
						? [mesh.material]
						: [];
					for (const material of materials as Record<string, unknown>[]) {
						for (const value of Object.values(material)) {
							(value as { isTexture?: boolean; dispose?(): void })?.isTexture &&
								(value as { dispose(): void }).dispose();
						}
						(material as { dispose(): void }).dispose();
					}
				});
				renderer.dispose();
				draco.dispose();
				canvas.remove();
				stop.current = null;
			};

			frame = requestAnimationFrame(draw);
			setState("model");
		} catch {
			stop.current?.();
			setState("failed");
		}
	}

	function hide() {
		stop.current?.();
		setState("picture");
	}

	return (
		<figure className="viewer">
			<div className="stage" ref={holder} data-state={state}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					className="shot"
					src={`/img/${pic.file}`}
					width={pic.width}
					height={pic.height}
					alt={say(pic.alt, locale)}
					loading="lazy"
				/>
			</div>
			{offered && state !== "failed" && (
				<figcaption>
					<button
						type="button"
						className="go3d"
						onClick={state === "model" ? hide : show}
						disabled={state === "loading"}
					>
						{say(
							state === "model"
								? ui.seePicture
								: state === "loading"
								? ui.loading3d
								: ui.see3d,
							locale
						)}
						<span className="sr">{` — ${name}`}</span>
					</button>
				</figcaption>
			)}
			{state === "failed" && (
				<figcaption className="warn">{say(ui.no3d, locale)}</figcaption>
			)}
		</figure>
	);
}
