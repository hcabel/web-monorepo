/**
 * Everything the front page says. The timeline, the details under each line, the
 * highlights and the open source list all read these entries, so they cannot
 * disagree. Adding a project means adding one entry to `projects`; see
 * `apps/portfolio/README.md`.
 */

/**
 * A text in both languages, or one string when both languages write it the same.
 *
 * Inside a text, `*a title*` and `` `code` `` are marked as Markdown marks them.
 * A title in the other language gives its two letters first, as in
 * `*fr:Architecte en technologie du numérique*`.
 */
export type Text = string | { en: string; fr: string };

export type Area = "games" | "systems" | "tools" | "web" | "embedded" | "linux";

/** A month as `YYYY-MM`, or a year alone as `YYYY` when the month is not known. */
export type Month = string;

/** One stretch of work: when it started, and when it ended or `null` while it goes on. */
export type Period = [start: Month, end: Month | null];

export type Status =
	| "released"
	| "in-progress"
	| "experiment"
	| "school"
	| "contribution";

export interface Link {
	label: Text;
	/** The address, which can differ between languages, as the HugoMeet videos do. */
	url: Text;
}

export interface Picture {
	/** A file of `public/img/`. */
	file: string;
	/** What the picture shows, for people who cannot see it. */
	alt: Text;
	width: number;
	height: number;
}

/**
 * A model of `public/3dScenes/` that the details can show running, with the
 * picture above as its poster. The scene is comfort: it loads only when the
 * entry is opened, only where WebGL works, and never carries a fact the
 * picture and the words do not already carry.
 */
export interface SceneModel {
	/** A file of `public/3dScenes/`. */
	file: string;
	/**
	 * The atlas of `public/3dScenes/` that colours it. These models carry no
	 * material of their own: one unlit texture is laid over every mesh, which is
	 * how they were built and why they need no lights.
	 */
	texture: string;
	/**
	 * How far the camera pulls back, counted in radiuses of the model, so the
	 * framing does not depend on the size the model was exported at. 1 fills the
	 * frame.
	 */
	zoom?: number;
	/** How high the camera sits, as a share of that distance. */
	height?: number;
}

/** One cached number of `apps/caching-api`, named as its `stats.json` writes it. */
export interface StatSource {
	project: string;
	platform: string;
	name: string;
}

export interface Stat {
	/** The numbers to add up. Two of them when one number covers two videos. */
	sources: StatSource[];
	/** What the number counts, on the line: "12,975 installs". */
	kind: Text;
	/** The sentence beside the number. Each `{part}` links to the url at the same place. */
	label: Text;
	urls: string[];
}

export interface Highlight {
	/** 1 comes first, with the larger picture. */
	rank: number;
	/** Shorter than the text in the timeline, which it does not repeat. */
	text: Text;
	link?: Link;
}

/** Work merged into someone else's project. */
export interface Contribution {
	/** 1 is listed first in the open source section. */
	rank: number;
	/** How many changes were merged. */
	merged: number;
	/** The public record of the merged work. */
	url: string;
	/** What the project is, when the few words on the line say something else. */
	about?: Text;
	/** What was changed, when the details of the entry say more than that. */
	text?: Text;
}

/** A job or a school. */
export interface Work {
	id: string;
	name: Text;
	/** The official title of the job, shown as the few words on its line. */
	role: Text;
	/** The first one is the main area and gives the line its color. */
	areas: [Area, ...Area[]];
	periods: Period[];
	/** The period in words. */
	when: Text;
	/** At most three sentences, public facts and general descriptions only. */
	text: Text;
	/** School rather than a job, so it gets its own line of the wall. */
	school?: true;
	/**
	 * The opening stretch of the job that was an internship. It is drawn on the
	 * same bar, hatched rather than solid, so one job stays one bar.
	 */
	internship?: Period;
	/** That stretch in words, written by hand like every other period. */
	internshipWhen?: Text;
}

export interface Project {
	id: string;
	name: Text;
	/** What it is, in a few words. */
	role: Text;
	/** The first one is the main area and gives the line its color. */
	areas: [Area, ...Area[]];
	/** Shown in the first view. Ten at most, which a content test enforces. */
	main?: true;
	/**
	 * Something kept rather than built. Drawn as a thin rule, because a bar is
	 * as long as a thing has existed, and a setup that has simply gone on for
	 * three years would otherwise outweigh every project on the wall.
	 */
	quiet?: true;
	periods: Period[];
	/** The period in words, without the "still online" and "open source" marks. */
	when: Text;
	status: Status;
	/** Adds "still online" to the status and to the period. */
	stillOnline?: true;
	/** Says that the code is private, instead of linking to it. */
	privateCode?: true;
	text: Text;
	links?: Link[];
	pic?: Picture;
	/** A model the details can show running, once the entry is opened. */
	scene?: SceneModel;
	/** No picture exists yet, so the details keep a frame that says so. */
	picToCome?: true;
	stats?: Stat[];
	highlight?: Highlight;
	contribution?: Contribution;
}

/** A way of writing code. Each one runs from its start to today. */
export interface CodeWay {
	id: string;
	name: Text;
	periods: Period[];
	when: Text;
	text: Text;
}

/** The first year of the axis. */
export const firstYear = 2019;

/** The areas, in the order the filter shows them. */
export const areaNames: Record<Area, Text> = {
	games: { en: "Games & graphics", fr: "Jeux et graphismes" },
	systems: { en: "Systems", fr: "Systèmes" },
	tools: { en: "Tools", fr: "Outils" },
	web: "Web",
	embedded: { en: "Embedded", fr: "Embarqué" },
	linux: "Linux",
};

export const statusNames: Record<Status, Text> = {
	released: { en: "Released", fr: "Publié" },
	"in-progress": { en: "In progress", fr: "En cours" },
	experiment: { en: "Experiment", fr: "Expérimentation" },
	school: { en: "School project", fr: "Projet d’école" },
	contribution: {
		en: "Open source contribution",
		fr: "Contribution open source",
	},
};

/** The words of the interface. `{n}` and `{total}` are filled in where they appear. */
export const ui = {
	job: { en: "Software engineer", fr: "Ingénieur logiciel" },
	/*
	 * How the code gets written is a dated line of the wall, under "how I write
	 * code", where it can be read against the eight years around it. Saying it
	 * here as well would make it the loudest fact on the page, which is not what
	 * the wall says about it.
	 */
	intro: {
		en: "I’ve written firmware, game tools, web apps and a voxel engine, most of it by hand. Today I spend more of my time on architecture and on leading projects.",
		fr: "J’ai écrit des firmwares, des outils pour le jeu vidéo, des applications web et un moteur voxel, en grande partie à la main. Aujourd’hui, je passe plus de temps sur l’architecture et sur les projets que je mène.",
	},
	skip: { en: "Skip to the timeline", fr: "Aller au parcours" },
	menu: { en: "On this page", fr: "Sur cette page" },
	timeline: { en: "Timeline", fr: "Parcours" },
	timelineHint: {
		en: "Open a line to read about it.",
		fr: "Ouvrez une ligne pour en savoir plus.",
	},
	pickArea: { en: "Show one area", fr: "Afficher un seul domaine" },
	allAreas: { en: "All areas", fr: "Tous les domaines" },
	closeAll: { en: "Close all", fr: "Tout fermer" },
	/* Work and school are two lines of the wall, so each one names itself. */
	work: { en: "Work", fr: "Travail" },
	school: { en: "School", fr: "École" },
	/** The opening stretch of MADO XR, drawn hatched on the same bar. */
	internship: { en: "Internship", fr: "Stage" },
	projects: { en: "Projects", fr: "Projets" },
	pickProjects: { en: "Which projects", fr: "Quels projets" },
	main: { en: "Main {n}", fr: "Principaux {n}" },
	all: { en: "All {n}", fr: "Tous {n}" },
	showMore: { en: "Show {n} more projects", fr: "Afficher {n} autres projets" },
	showMain: {
		en: "Show main projects only",
		fr: "Afficher seulement les principaux",
	},
	count: { en: "{n} of {total}", fr: "{n} sur {total}" },
	code: { en: "How I write code", fr: "Comment j’écris du code" },
	private: { en: "The code is private", fr: "Le code est privé" },
	/** Added to the status and to the period of a project that is still up. */
	stillOnline: { en: "still online", fr: "toujours en ligne" },
	/** Added to the period of a contribution, so its line says what it is. */
	openSourceMark: "open source",
	highlights: { en: "Highlights", fr: "À la une" },
	openSource: "Open source",
	openSourceHint: {
		en: "Changes merged into other people’s projects.",
		fr: "Mes modifications intégrées aux projets d’autres personnes.",
	},
	mergedOne: { en: "1 merged change", fr: "1 modification intégrée" },
	merged: { en: "{n} merged changes", fr: "{n} modifications intégrées" },
	contact: "Contact",
	contactHint: {
		en: "Write to me in English or in French.",
		fr: "Écrivez-moi en français ou en anglais.",
	},
	/* The wall */
	years: { en: "years writing software", fr: "ans à écrire du code" },
	axisLabel: { en: "Everything, dated", fr: "Tout, daté" },
	entries: { en: "{n} entries", fr: "{n} entrées" },
	/* The three marks a bar can carry, written out beside the wall. */
	markMerged: {
		en: "Merged into another project",
		fr: "Intégré à un autre projet",
	},
	markUnsure: { en: "Months not recorded", fr: "Mois non notés" },
	/* What the details can show */
	see3d: { en: "See it in 3D", fr: "Voir en 3D" },
	seePicture: { en: "Show the picture", fr: "Afficher l’image" },
	loading3d: { en: "Loading the model…", fr: "Chargement du modèle…" },
	no3d: {
		en: "The model could not be shown here. The picture says the same thing.",
		fr: "Le modèle n’a pas pu s’afficher ici. L’image dit la même chose.",
	},
	picToCome: {
		en: "A picture of this one is still to come.",
		fr: "Une image de ce projet reste à faire.",
	},
} satisfies Record<string, Text>;

/** Where to write to Hugo, and the three places his work is public. */
export const contactLinks: Link[] = [
	{ label: "work@hugocabel.com", url: "mailto:work@hugocabel.com" },
	{ label: "GitHub", url: "https://github.com/hcabel" },
	{ label: "LinkedIn", url: "https://www.linkedin.com/in/hugo-c-553701202/" },
	{ label: "YouTube", url: "https://www.youtube.com/c/hugocabel" },
];

export const work: Work[] = [
	{
		id: "aive",
		name: "Aive",
		role: { en: "Back end engineer", fr: "Ingénieur back-end" },
		areas: ["web", "systems"],
		periods: [["2025-10", null]],
		when: { en: "Oct 2025 to now", fr: "Depuis oct. 2025" },
		text: {
			en: "The back end of a video platform that uses AI, written in Go. I reworked the FFmpeg pipeline that renders the videos and automated the deployments. I also lead features from design to release.",
			fr: "Le back-end d’une plateforme vidéo qui utilise l’IA, écrit en Go. J’ai repris le pipeline FFmpeg qui génère les vidéos et automatisé les déploiements. Je mène aussi des fonctionnalités, de la conception à la mise en production.",
		},
	},
	{
		id: "mighty-games",
		name: "Mighty Games",
		role: { en: "System programmer", fr: "Programmeur système" },
		areas: ["games", "tools"],
		periods: [["2023-10", "2025-05"]],
		when: { en: "Oct 2023 to May 2025", fr: "Oct. 2023 à mai 2025" },
		text: {
			en: "Bots that test other studios’ games, in C++ and C#. I designed a small language to describe fighting-game combos, and the code that plays them in the game. I also built a navigation system that works across different types of games.",
			fr: "Des bots qui testent les jeux d’autres studios, en C++ et en C#. J’ai conçu un petit langage pour décrire les combos des jeux de combat, et le code qui les joue dans le jeu. J’ai aussi développé un système de navigation qui fonctionne dans différents types de jeux.",
		},
	},
	{
		id: "mado-xr",
		name: "MADO XR",
		role: "Lead software engineer",
		areas: ["web", "games", "tools"],
		periods: [["2021-03", "2023-03"]],
		internship: ["2021-03", "2021-08"],
		internshipWhen: { en: "Mar to Aug 2021", fr: "Mars à août 2021" },
		when: { en: "Mar 2021 to Mar 2023", fr: "Mars 2021 à mars 2023" },
		text: {
			en: "I led a platform for game streaming and virtual production. I built the WebRTC streaming, the API and two Unreal plugins, one of which talks to physical cameras. I also trained junior developers and helped with hiring.",
			fr: "J’ai dirigé le développement d’une plateforme de streaming de jeux et de production virtuelle. J’ai réalisé le streaming en WebRTC, l’API et deux plugins Unreal, dont un qui communique avec de vraies caméras. J’ai aussi formé des développeurs juniors et participé aux recrutements.",
		},
	},
	{
		id: "42",
		name: "42 Paris",
		role: { en: "Programming school", fr: "École de programmation" },
		school: true,
		areas: ["systems", "games"],
		periods: [["2019-01", "2023"]],
		when: { en: "Jan 2019 to 2023", fr: "Janv. 2019 à 2023" },
		text: {
			en: "A programming school without teachers or classes, where I learned C and systems programming by building projects. I passed its one-month entrance exam in January 2019 and started that spring. I graduated with the title of digital technology architect (*fr:Architecte en technologie du numérique*).",
			fr: "Une école de programmation sans professeurs ni cours, où j’ai appris le C et la programmation système en réalisant des projets. J’ai réussi la « piscine », un mois de sélection, en janvier 2019 et j’ai commencé au printemps. J’y ai obtenu le titre d’*Architecte en technologie du numérique*.",
		},
	},
];

export const projects: Project[] = [
	{
		id: "keyboard",
		name: { en: "Split keyboard", fr: "Clavier split" },
		role: {
			en: "With firmware I write in Rust",
			fr: "Avec mon propre firmware en Rust",
		},
		areas: ["embedded", "systems"],
		main: true,
		quiet: true,
		periods: [
			["2024-04", "2024-06"],
			["2024-11", "2024-11"],
			["2025-08", "2025-08"],
			["2025-12", "2026-05"],
			["2026-12", null],
		],
		when: {
			en: "Apr 2024 to now, on and off",
			fr: "Depuis avr. 2024, par intermittence",
		},
		status: "in-progress",
		privateCode: true,
		text: {
			en: "In April 2024 I built a Corne, an open design with 42 keys split between two halves. A Bluetooth version followed in August 2025. Since December 2025 I’ve been writing my own firmware for it, and it isn’t finished.",
			fr: "En avril 2024, j’ai assemblé un Corne, un modèle libre dont les 42 touches sont réparties en deux moitiés. Une version Bluetooth a suivi en août 2025. Depuis décembre 2025, j’écris mon propre firmware, qui n’est pas encore terminé.",
		},
	},
	{
		id: "linux-setup",
		name: { en: "Linux setup", fr: "Configuration Linux" },
		role: { en: "Neovim, Hyprland and NixOS", fr: "Neovim, Hyprland et NixOS" },
		areas: ["linux", "tools"],
		main: true,
		quiet: true,
		periods: [["2023-03", null]],
		when: { en: "Mar 2023 to now", fr: "Depuis mars 2023" },
		status: "in-progress",
		text: {
			en: "I’ve kept my Neovim configuration in Git since March 2023. Hyprland followed in 2024 and NixOS in 2026, so the whole machine can now be rebuilt from one repository.",
			fr: "Ma configuration Neovim est dans Git depuis mars 2023. Hyprland a suivi en 2024 et NixOS en 2026. Toute la machine peut maintenant être reconstruite à partir d’un seul dépôt.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/nixos",
			},
			{
				label: { en: "Neovim configuration", fr: "Configuration Neovim" },
				url: "https://github.com/hcabel/neovim-config",
			},
		],
	},
	{
		id: "hugocabel-com",
		name: "hugocabel.com",
		role: { en: "This website", fr: "Ce site" },
		areas: ["web"],
		periods: [
			["2022-09", "2023-02"],
			["2026-03", null],
		],
		when: {
			en: "Sep 2022 to now, with a break",
			fr: "Depuis sept. 2022, avec une pause",
		},
		status: "released",
		text: {
			en: "I built it from September 2022 to February 2023 and picked it up again in March 2026. A script collects installs, stars and video views, and a small API serves them to the page.",
			fr: "Je l’ai construit de septembre 2022 à février 2023, puis repris en mars 2026. Un script récupère les installations, les étoiles et les vues des vidéos, et une petite API les transmet à la page.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/web-monorepo",
			},
		],
	},
	{
		id: "bofus",
		name: "Bofus",
		role: { en: "Rebuilding Dofus in Rust", fr: "Refaire Dofus en Rust" },
		areas: ["games"],
		periods: [
			["2025-05", "2025-05"],
			["2025-12", "2025-12"],
			["2026-07", "2026-08"],
		],
		when: {
			en: "May 2025 to Aug 2026, on and off",
			fr: "Mai 2025 à août 2026, par intermittence",
		},
		status: "experiment",
		text: {
			en: "I started with the game’s first area, Incarnam, to try the Bevy engine. Players connect directly to each other. It isn’t finished.",
			fr: "J’ai commencé par la première zone du jeu, Incarnam, pour essayer le moteur Bevy. Les joueurs se connectent directement entre eux. Le projet n’est pas terminé.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/Bofus",
			},
		],
	},
	{
		id: "rmk",
		name: "RMK",
		role: { en: "Keyboard firmware in Rust", fr: "Firmware de clavier en Rust" },
		areas: ["embedded"],
		periods: [["2025-02", "2025-02"]],
		when: { en: "Feb 2025", fr: "Févr. 2025" },
		status: "contribution",
		text: {
			en: "A fix for the Bluetooth serial number on ESP32 boards.",
			fr: "Une correction du numéro de série Bluetooth sur les cartes ESP32.",
		},
		links: [
			{
				label: { en: "The change on GitHub", fr: "La modification sur GitHub" },
				url: "https://github.com/haobogu/rmk/pull/265",
			},
		],
		contribution: {
			rank: 2,
			merged: 1,
			url: "https://github.com/haobogu/rmk/pull/265",
		},
	},
	{
		id: "bevy-editor",
		name: {
			en: "Bevy’s editor prototypes",
			fr: "Prototypes de l’éditeur Bevy",
		},
		role: { en: "11 merged changes", fr: "11 modifications intégrées" },
		areas: ["games", "tools"],
		main: true,
		periods: [["2024-10", "2024-11"]],
		when: { en: "Oct to Nov 2024", fr: "Oct. à nov. 2024" },
		status: "contribution",
		text: {
			en: "I worked on the asset browser, a scroll box, the project launcher and fixes for Linux, in the repository where an editor for the Bevy game engine is being prototyped.",
			fr: "J’ai travaillé sur le navigateur d’assets, une zone de défilement, le lanceur de projets et des corrections pour Linux, dans le dépôt où se prépare un éditeur pour le moteur de jeu Bevy.",
		},
		links: [
			{
				label: {
					en: "The 11 changes on GitHub",
					fr: "Les 11 modifications sur GitHub",
				},
				url: "https://github.com/bevyengine/bevy_editor_prototypes/pulls?q=is%3Apr+is%3Amerged+author%3Ahcabel",
			},
		],
		contribution: {
			rank: 1,
			merged: 11,
			url: "https://github.com/bevyengine/bevy_editor_prototypes/pulls?q=is%3Apr+is%3Amerged+author%3Ahcabel",
			about: {
				en: "Editor for a Rust game engine",
				fr: "Éditeur pour un moteur de jeu en Rust",
			},
			text: {
				en: "The asset browser, a scroll box, the project launcher and fixes for Linux.",
				fr: "Le navigateur d’assets, une zone de défilement, le lanceur de projets et des corrections pour Linux.",
			},
		},
	},
	{
		id: "librehardwaremonitor",
		name: "LibreHardwareMonitor",
		role: {
			en: "Hardware monitor for Windows",
			fr: "Suivi du matériel sous Windows",
		},
		areas: ["systems"],
		periods: [["2024-08", "2024-08"]],
		when: { en: "Aug 2024", fr: "Août 2024" },
		status: "contribution",
		text: {
			en: "The sensor column now grows with the window, and each session can have its own log file.",
			fr: "La colonne des capteurs s’agrandit maintenant avec la fenêtre, et chaque session peut avoir son propre fichier journal.",
		},
		links: [
			{
				label: { en: "The change on GitHub", fr: "La modification sur GitHub" },
				url: "https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/pull/1397",
			},
		],
		contribution: {
			rank: 3,
			merged: 1,
			url: "https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/pull/1397",
		},
	},
	{
		id: "openvoxel",
		name: "OpenVoxel",
		role: {
			en: "Voxel engine in C++, then Rust",
			fr: "Moteur voxel en C++, puis en Rust",
		},
		areas: ["games", "systems"],
		main: true,
		periods: [["2023-03", "2024-01"]],
		when: { en: "Mar 2023 to Jan 2024", fr: "Mars 2023 à janv. 2024" },
		status: "experiment",
		text: {
			en: "It draws with ray tracing on the graphics card, and has its own build tool and interface library. I wrote it in C++, then started again in Rust. Neither version is finished.",
			fr: "Le rendu se fait en ray tracing sur la carte graphique, et le moteur a son propre outil de compilation et sa propre bibliothèque d’interface. Je l’ai écrit en C++, puis recommencé en Rust. Aucune des deux versions n’est terminée.",
		},
		links: [
			{
				label: { en: "C++ version on GitHub", fr: "Version C++ sur GitHub" },
				url: "https://github.com/hcabel/OpenVoxel",
			},
		],
		picToCome: true,
	},
	{
		id: "std-format",
		name: {
			en: "`std::format` highlighter",
			fr: "Coloration de `std::format`",
		},
		role: { en: "Extension for VS Code", fr: "Extension pour VS Code" },
		areas: ["tools"],
		periods: [["2023-08", "2023-08"]],
		when: { en: "Aug 2023", fr: "Août 2023" },
		status: "released",
		text: {
			en: "It colors the placeholders in C++ `std::format` strings.",
			fr: "Elle colore les emplacements des valeurs dans les chaînes `std::format` de C++.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/std-format-placeholder-highlighter",
			},
		],
	},
	{
		id: "unreal-vscode-helper",
		name: "UnrealVsCodeHelper",
		role: {
			en: "VS Code tools for Unreal Engine",
			fr: "Outils VS Code pour Unreal Engine",
		},
		areas: ["tools", "games"],
		main: true,
		periods: [["2022-05", "2022-08"]],
		when: { en: "May to Aug 2022", fr: "Mai à août 2022" },
		status: "released",
		stillOnline: true,
		text: {
			en: "Buttons to build and launch, search in the Unreal docs, and a shortcut between header and source files. It replaces launch files that had to be edited by hand.",
			fr: "Des boutons pour compiler et lancer, une recherche dans la documentation d’Unreal et un raccourci entre les fichiers d’en-tête et les fichiers source. Il remplace des fichiers de lancement à modifier à la main.",
		},
		links: [
			{
				label: "VS Code Marketplace",
				url: "https://marketplace.visualstudio.com/items?itemName=HugoCabel.uvch",
			},
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/UnrealVsCodeHelper",
			},
			{
				label: { en: "Video", fr: "Vidéo" },
				url: "https://www.youtube.com/watch?v=_usDZ6osnR4",
			},
		],
		/*
		 * Cropped to the extension itself. The whole two-window screenshot it was
		 * taken from is `uvch-full.webp`, in which nothing was readable at the size
		 * the page shows a picture.
		 */
		pic: {
			file: "uvch.webp",
			alt: {
				en: "The UnrealVsCodeHelper panel in VS Code, with its build and launch buttons above a list of Unreal documentation pages, beside the C++ file it was opened from",
				fr: "Le panneau d’UnrealVsCodeHelper dans VS Code, avec ses boutons de compilation et de lancement au-dessus d’une liste de pages de la documentation d’Unreal, à côté du fichier C++ depuis lequel il a été ouvert",
			},
			width: 742,
			height: 730,
		},
		scene: {
			file: "uvch_scene.glb",
			texture: "T_Uvch.webp",
			zoom: 1.0,
			height: 0.2,
		},
		stats: [
			{
				sources: [
					{
						project: "Unreal VsCode Helper",
						platform: "vscode marketplace",
						name: "Installs",
					},
				],
				kind: { en: "installs", fr: "installations" },
				label: {
					en: "installs on the {VS Code Marketplace}",
					fr: "installations sur le {VS Code Marketplace}",
				},
				urls: [
					"https://marketplace.visualstudio.com/items?itemName=HugoCabel.uvch",
				],
			},
			{
				sources: [
					{
						project: "Unreal VsCode Helper",
						platform: "youtube",
						name: "Views",
					},
				],
				kind: { en: "video views", fr: "vues" },
				label: { en: "views on {YouTube}", fr: "vues sur {YouTube}" },
				urls: ["https://www.youtube.com/watch?v=_usDZ6osnR4"],
			},
			{
				sources: [
					{
						project: "Unreal VsCode Helper",
						platform: "github",
						name: "Stars",
					},
				],
				kind: { en: "GitHub stars", fr: "étoiles GitHub" },
				label: { en: "stars on {GitHub}", fr: "étoiles sur {GitHub}" },
				urls: ["https://github.com/hcabel/UnrealVsCodeHelper"],
			},
		],
		highlight: {
			rank: 1,
			text: {
				en: "VS Code tools for Unreal Engine: buttons to build and launch, search in the Unreal docs, and a shortcut between header and source files.",
				fr: "Des outils VS Code pour Unreal Engine : des boutons pour compiler et lancer, une recherche dans la documentation d’Unreal et un raccourci entre les fichiers d’en-tête et les fichiers source.",
			},
		},
	},
	{
		id: "matchmaking",
		name: { en: "Multiplayer matchmaking", fr: "Matchmaking multijoueur" },
		role: { en: "Lobbies for an Unreal game", fr: "Salons pour un jeu Unreal" },
		areas: ["games"],
		periods: [["2022-08", "2022-09"]],
		when: { en: "Aug to Sep 2022", fr: "Août à sept. 2022" },
		status: "experiment",
		text: {
			en: "Players open a lobby, search for one and join it, through Unreal’s online sessions.",
			fr: "Les joueurs ouvrent un salon, en cherchent un ou en rejoignent un, grâce aux sessions en ligne d’Unreal.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/Multiplayer-matchmaking",
			},
		],
	},
	{
		id: "hugomeet",
		name: "HugoMeet",
		role: {
			en: "Video calls in the browser",
			fr: "Visioconférence dans le navigateur",
		},
		areas: ["web"],
		main: true,
		periods: [["2021-10", "2022-03"]],
		when: { en: "Oct 2021 to Mar 2022", fr: "Oct. 2021 à mars 2022" },
		status: "experiment",
		stillOnline: true,
		text: {
			en: "The owner of a room approves who enters. I made it to learn WebRTC, because I had something similar to build, then explained it in two videos.",
			fr: "Le propriétaire d’un salon choisit qui peut entrer. Je l’ai fait pour apprendre WebRTC, parce que j’avais quelque chose de similaire à construire, puis je l’ai expliqué dans deux vidéos.",
		},
		links: [
			{
				label: { en: "Try it", fr: "L’essayer" },
				url: "https://meet.hugocabel.com",
			},
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/HugoMeet",
			},
			{
				label: { en: "Video", fr: "Vidéo" },
				url: {
					en: "https://www.youtube.com/watch?v=2oupECsHxPU",
					fr: "https://www.youtube.com/watch?v=XQ5PZToo1qo",
				},
			},
		],
		pic: {
			file: "hugomeet.webp",
			alt: {
				en: "A HugoMeet call between two people, with a third person asking to join",
				fr: "Un appel HugoMeet entre deux personnes, et une troisième qui demande à entrer",
			},
			width: 1120,
			height: 700,
		},
		scene: {
			file: "hugomeet_scene.glb",
			texture: "T_HugoMeet.webp",
			zoom: 1.0,
			height: 0.18,
		},
		stats: [
			{
				sources: [
					{ project: "HugoMeet", platform: "youtube", name: "Views - en" },
					{ project: "HugoMeet", platform: "youtube", name: "Views - fr" },
				],
				kind: { en: "video views", fr: "vues" },
				label: {
					en: "views on YouTube, in {English} and {French}",
					fr: "vues sur YouTube, en {anglais} et en {français}",
				},
				urls: [
					"https://www.youtube.com/watch?v=2oupECsHxPU",
					"https://www.youtube.com/watch?v=XQ5PZToo1qo",
				],
			},
			{
				sources: [{ project: "HugoMeet", platform: "github", name: "Stars" }],
				kind: { en: "GitHub stars", fr: "étoiles GitHub" },
				label: { en: "stars on {GitHub}", fr: "étoiles sur {GitHub}" },
				urls: ["https://github.com/hcabel/HugoMeet"],
			},
		],
		highlight: {
			rank: 2,
			text: {
				en: "Video calls in the browser, where the owner of a room approves who enters. I made it to learn WebRTC.",
				fr: "Des appels vidéo dans le navigateur, où le propriétaire d’un salon choisit qui peut entrer. Je l’ai fait pour apprendre WebRTC.",
			},
			link: {
				label: { en: "Try HugoMeet", fr: "Essayer HugoMeet" },
				url: "https://meet.hugocabel.com",
			},
		},
	},
	{
		id: "army-challenge",
		name: { en: "Army challenge with HEC", fr: "Challenge armée avec HEC" },
		role: {
			en: "Public news turned into charts",
			fr: "Actualités publiques en graphiques",
		},
		areas: ["web"],
		periods: [["2021-07", "2021-07"]],
		when: { en: "Jul 2021", fr: "Juil. 2021" },
		status: "experiment",
		text: {
			en: "A prototype for a challenge between 42, HEC and École de Guerre. It collected news from public sources and showed what stood out.",
			fr: "Un prototype pour un challenge entre 42, HEC et l’École de Guerre. Il collectait des actualités de sources publiques et montrait ce qui en ressortait.",
		},
	},
	{
		id: "ray-tracer",
		name: "Ray tracer",
		role: {
			en: "Renderer in C with 3D fractals",
			fr: "Rendu en C, avec des fractales 3D",
		},
		areas: ["games", "systems"],
		main: true,
		periods: [["2020-09", "2021-02"]],
		when: { en: "Sep 2020 to Feb 2021", fr: "Sept. 2020 à févr. 2021" },
		status: "school",
		text: {
			en: "It started as a 42 project. I added a second version that runs on the graphics card, the fractals and an editor to build scenes.",
			fr: "C’était au départ un projet de 42. J’y ai ajouté une deuxième version qui tourne sur la carte graphique, les fractales et un éditeur de scènes.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/RayTracerEngine",
			},
		],
		pic: {
			file: "raytracer.webp",
			alt: {
				en: "A scene drawn by the ray tracer: four pillars, a cone and a cube in a red room",
				fr: "Une scène dessinée par le ray tracer : quatre piliers, un cône et un cube dans une pièce rouge",
			},
			width: 696,
			height: 464,
		},
	},
	{
		id: "infinite-terrain",
		name: { en: "Infinite terrain", fr: "Terrain infini" },
		role: {
			en: "Endless landscape for Unreal",
			fr: "Paysage sans fin pour Unreal",
		},
		areas: ["games"],
		main: true,
		periods: [["2020-07", "2020-08"]],
		when: { en: "Jul to Aug 2020", fr: "Juil. à août 2020" },
		status: "experiment",
		text: {
			en: "The ground is generated around the player with an octree and marching cubes. It took about a month, and it became my first video.",
			fr: "Le sol est généré autour du joueur avec un octree et des marching cubes. Le projet m’a pris environ un mois, et il est devenu ma première vidéo.",
		},
		links: [
			{
				label: { en: "Video", fr: "Vidéo" },
				url: "https://www.youtube.com/watch?v=MHB8Tn3zbqM",
			},
		],
		pic: {
			file: "terrain.webp",
			alt: {
				en: "A block of generated land with arches, grass and water",
				fr: "Un bloc de terrain généré, avec des arches, de l’herbe et de l’eau",
			},
			width: 1120,
			height: 700,
		},
		scene: {
			file: "procedural_terrain_scene.glb",
			texture: "T_ProceduralTerrain.webp",
			zoom: 1.3,
			height: 0.22,
		},
		stats: [
			{
				sources: [
					{
						project: "Procedural Terrain",
						platform: "youtube",
						name: "Views",
					},
				],
				kind: { en: "video views", fr: "vues" },
				label: { en: "views on {YouTube}", fr: "vues sur {YouTube}" },
				urls: ["https://www.youtube.com/watch?v=MHB8Tn3zbqM"],
			},
		],
		highlight: {
			rank: 3,
			text: {
				en: "An endless landscape for Unreal Engine. The ground is generated around the player with an octree and marching cubes.",
				fr: "Un paysage sans fin pour Unreal Engine. Le sol est généré autour du joueur avec un octree et des marching cubes.",
			},
		},
	},
	{
		id: "fdf",
		name: "FDF",
		role: {
			en: "Height maps drawn in 3D",
			fr: "Cartes de relief dessinées en 3D",
		},
		areas: ["games", "systems"],
		main: true,
		periods: [["2019-05", "2019-06"]],
		when: { en: "May to Jun 2019", fr: "Mai à juin 2019" },
		status: "school",
		text: {
			en: "My first graphics project, made in C with a classmate. You can turn the wireframe, zoom and change its colors. The rotation uses matrices, which went beyond the subject.",
			fr: "Mon premier projet graphique, fait en C avec un camarade. On peut tourner le modèle en fil de fer, zoomer et changer ses couleurs. La rotation utilise des matrices, ce qui allait plus loin que le sujet.",
		},
		links: [
			{
				label: { en: "Code on GitHub", fr: "Code sur GitHub" },
				url: "https://github.com/hcabel/FDF",
			},
		],
		pic: {
			file: "fdf.webp",
			alt: {
				en: "The number 42 drawn as a wireframe, seen at an angle",
				fr: "Le nombre 42 dessiné en fil de fer, vu de biais",
			},
			width: 840,
			height: 596,
		},
	},
];

/** In the order they started. Each one still runs today. */
export const codeWays: CodeWay[] = [
	{
		id: "by-hand",
		name: { en: "By hand", fr: "À la main" },
		periods: [["2019-01", null]],
		when: { en: "From 2019", fr: "Depuis 2019" },
		text: {
			en: "How I learned to program, starting with C. I still review code this way.",
			fr: "J’ai appris à programmer comme ça, en commençant par le C. C’est encore comme ça que je relis le code.",
		},
	},
	{
		id: "autocompletion",
		name: { en: "Autocompletion", fr: "Autocomplétion" },
		periods: [["2023-02", null]],
		when: { en: "From Feb 2023", fr: "Depuis févr. 2023" },
		text: {
			en: "GitHub Copilot, which suggests the next lines while I type.",
			fr: "GitHub Copilot, qui propose la suite du code pendant que j’écris.",
		},
	},
	{
		id: "agents",
		name: { en: "Coding agents", fr: "Agents de code" },
		periods: [["2026-03", null]],
		when: { en: "From Mar 2026", fr: "Depuis mars 2026" },
		text: {
			en: "First Copilot’s agent, then Claude Code since August 2026. The agent writes the code. I decide how it should work, and I review it.",
			fr: "D’abord l’agent de Copilot, puis Claude Code depuis août 2026. L’agent écrit le code. Je décide comment il doit fonctionner, et je le relis.",
		},
	},
	{
		id: "harness",
		name: {
			en: "My own skills and harness",
			fr: "Mes propres skills et harness",
		},
		periods: [["2026-12", null]],
		when: { en: "From Dec 2026", fr: "Depuis déc. 2026" },
		text: {
			en: "Instructions and checks that I write once and share between projects, so every agent follows the same rules. Each change starts with a spec, and I run two or three tasks at once.",
			fr: "Des instructions et des vérifications que j’écris une fois et que je partage entre mes projets, pour que chaque agent suive les mêmes règles. Chaque changement commence par une spec, et je mène deux ou trois tâches à la fois.",
		},
	},
];

/** A project the page highlights, with its highlight filled in. */
export type Highlighted = Project & { highlight: Highlight };

/** A project that is a contribution, with its contribution filled in. */
export type Contributed = Project & { contribution: Contribution };

/** The highlighted projects, the strongest numbers first. */
export const highlights: Highlighted[] = projects
	.filter((p): p is Highlighted => Boolean(p.highlight))
	.sort((a, b) => a.highlight.rank - b.highlight.rank);

/** The contributions to other people's projects, in the order the page lists them. */
export const contributions: Contributed[] = projects
	.filter((p): p is Contributed => Boolean(p.contribution))
	.sort((a, b) => a.contribution.rank - b.contribution.rank);
