# Content

Everything the page shows, in English, with where each date comes from. Hugo approved it on 22 December 2026. The French texts are in `content.fr.md`. The same texts, with the address of every link, are in `mockup/src/entries.json`, as data.

## Introduction

> **Hugo Cabel, software engineer**
>
> I've written firmware, game tools, web apps and a voxel engine, most of it by hand. Today I spend more of my time on architecture and on leading projects. AI writes much of the code, and I decide how it should work and review it.

## Areas

Embedded, Web, Games & graphics, Systems, Tools, Linux. The first area of an entry is its main one and gives its color.

## Work and school

| Period | Entry | Role | Areas | Source |
| --- | --- | --- | --- | --- |
| Oct 2025 to now | Aive | Back end engineer | Web, Systems | LinkedIn |
| Oct 2023 to May 2025 | Mighty Games | System programmer | Games & graphics, Tools | LinkedIn |
| Mar 2021 to Mar 2023 | MADO XR | Lead software engineer | Web, Games & graphics, Tools | LinkedIn. "Lead" is the official title there |
| Jan 2019 to 2023 | 42 Paris | Programming school | Systems, Games & graphics | Start and title: Hugo. End: resume, year only |

- **Aive.** The back end of a video platform that uses AI, written in Go. I reworked the FFmpeg pipeline that renders the videos and automated the deployments. I also lead features from design to release.
- **Mighty Games.** Bots that test other studios' games, in C++ and C#. I designed a small language to describe fighting-game combos, and the code that plays them in the game. I also built a navigation system that works across different types of games.
- **MADO XR.** I led a platform for game streaming and virtual production. I built the WebRTC streaming, the API and two Unreal plugins, one of which talks to physical cameras. I also trained junior developers and helped with hiring.
- **42 Paris.** A programming school without teachers or classes, where I learned C and systems programming by building projects. I passed its one-month entrance exam in January 2019 and started that spring. I graduated with the title of digital technology architect (*Architecte en technologie du numérique*).

## Projects

The nine main projects are in bold. They are the ones shown first.

| Period | Project | In a few words | Areas | Status | Code | Source of the dates |
| --- | --- | --- | --- | --- | --- | --- |
| Apr 2024 to now, on and off | **Split keyboard** | With firmware I write in Rust | Embedded, Systems | In progress | Private | Hugo: first build 5 Apr 2024, Bluetooth version end of Aug 2025. Git: first tests May and June 2024, settings Nov 2024, own firmware Dec 2025 to May 2026 and since Dec 2026 |
| Mar 2023 to now | **Linux setup** | Neovim, Hyprland and NixOS | Linux, Tools | In progress | Public | Git: Neovim Mar 2023, Hyprland Nov 2024, NixOS Aug 2026 |
| Sep 2022 to now, with a break | hugocabel.com | This website | Web | Released | Public | Git: Sep 2022 to Feb 2023, again since Mar 2026 |
| May 2025 to Aug 2026, on and off | Bofus | Rebuilding Dofus in Rust | Games & graphics | Experiment | Public | Git: May 2025, Dec 2025, July and Aug 2026 |
| Feb 2025 | RMK | Keyboard firmware in Rust | Embedded | Contribution | Public | Merged change |
| Oct to Nov 2024 | **Bevy's editor prototypes** | 11 merged changes | Games & graphics, Tools | Contribution | Public | Merged from 21 Oct to 5 Nov 2024 |
| Aug 2024 | LibreHardwareMonitor | Hardware monitor for Windows | Systems | Contribution | Public | Merged 6 Aug 2024 |
| Mar 2023 to Jan 2024 | **OpenVoxel** | Voxel engine in C++, then Rust | Games & graphics, Systems | Experiment | Public before the release | Git: C++ Mar to Sep 2023, Rust Nov 2023 to Jan 2024 |
| Aug 2023 | `std::format` highlighter | Extension for VS Code | Tools | Released | Public | Git |
| Aug to Sep 2022 | Multiplayer matchmaking | Lobbies for an Unreal game | Games & graphics | Experiment | Public | Git |
| May to Aug 2022, still online | **UnrealVsCodeHelper** | VS Code tools for Unreal Engine | Tools, Games & graphics | Released | Public | Git: 109 of its 113 commits are from these months |
| Oct 2021 to Mar 2022, still online | **HugoMeet** | Video calls in the browser | Web | Experiment | Public | Git |
| Jul 2021 | Army challenge with HEC | Public news turned into charts | Web | Experiment | Not shown | Hugo, from memory |
| Sep 2020 to Feb 2021 | **Ray tracer** | Renderer in C with 3D fractals | Games & graphics, Systems | School project | Public | Git |
| Jul to Aug 2020 | **Infinite terrain** | Endless landscape for Unreal | Games & graphics | Experiment | Not online | Hugo: about a month of work. Video published in early Aug 2020 |
| May to Jun 2019 | **FDF** | Height maps drawn in 3D | Games & graphics, Systems | School project | Public | Git: 40 of its 58 commits are from these months |

"Not shown" and "Not online" mean that there is no repository to link, so the details say nothing about the code.

Left out: client work, projects that only recreate someone else's tool, 42 exercises that stayed within the subject, and test repositories.

- **Split keyboard.** In April 2024 I built a Corne, an open design with 42 keys split between two halves. A Bluetooth version followed in August 2025. Since December 2025 I've been writing my own firmware for it, and it isn't finished.
- **Linux setup.** I've kept my Neovim configuration in Git since March 2023. Hyprland followed in 2024 and NixOS in 2026, so the whole machine can now be rebuilt from one repository.
- **hugocabel.com.** I built it from September 2022 to February 2023 and picked it up again in March 2026. A script collects installs, stars and video views, and a small API serves them to the page.
- **Bofus.** I started with the game's first area, Incarnam, to try the Bevy engine. Players connect directly to each other. It isn't finished.
- **RMK.** A fix for the Bluetooth serial number on ESP32 boards.
- **Bevy's editor prototypes.** I worked on the asset browser, a scroll box, the project launcher and fixes for Linux, in the repository where an editor for the Bevy game engine is being prototyped.
- **LibreHardwareMonitor.** The sensor column now grows with the window, and each session can have its own log file.
- **OpenVoxel.** It draws with ray tracing on the graphics card, and has its own build tool and interface library. I wrote it in C++, then started again in Rust. Neither version is finished.
- **`std::format` highlighter.** It colors the placeholders in C++ `std::format` strings.
- **Multiplayer matchmaking.** Players open a lobby, search for one and join it, through Unreal's online sessions.
- **UnrealVsCodeHelper.** Buttons to build and launch, search in the Unreal docs, and a shortcut between header and source files. It replaces launch files that had to be edited by hand.
- **HugoMeet.** The owner of a room approves who enters. I made it to learn WebRTC, because I had something similar to build, then explained it in two videos.
- **Army challenge with HEC.** A prototype for a challenge between 42, HEC and École de Guerre. It collected news from public sources and showed what stood out.
- **Ray tracer.** It started as a 42 project. I added a second version that runs on the graphics card, the fractals and an editor to build scenes.
- **Infinite terrain.** The ground is generated around the player with an octree and marching cubes. It took about a month, and it became my first video.
- **FDF.** My first graphics project, made in C with a classmate. You can turn the wireframe, zoom and change its colors. The rotation uses matrices, which went beyond the subject.

The pictures are in `mockup/img/`, for the ray tracer, HugoMeet, UnrealVsCodeHelper, FDF and the infinite terrain. Their descriptions are in `content.fr.md`, in both languages. HugoMeet's shows a call with a request to join, taken from the current code. The terrain is a render of the 3D model on the current site.

## How I write code

| From | Way of writing code | Text | Source |
| --- | --- | --- | --- |
| 2019 | By hand | How I learned to program, starting with C. I still review code this way. | Start at 42 |
| Feb 2023 | Autocompletion | GitHub Copilot, which suggests the next lines while I type. | Start of the Copilot subscription |
| Mar 2026 | Coding agents | First Copilot's agent, then Claude Code since August 2026. The agent writes the code. I decide how it should work, and I review it. | Git: first agent commit 31 Mar 2026, in this repository. Claude Code from 8 Aug 2026 |
| Dec 2026 | My own skills and harness | Instructions and checks that I write once and share between projects, so every agent follows the same rules. Each change starts with a spec, and I run two or three tasks at once. | Git: added to the NixOS configuration on 20 and 21 Dec 2026 |

## Highlights

In this order. The numbers are those of 22 December 2026, and the page refreshes them every day.

| Project | Main area | Public numbers and their source |
| --- | --- | --- |
| UnrealVsCodeHelper | Tools | 12,975 installs on the VS Code Marketplace, 93,715 views on YouTube, 34 stars on GitHub |
| HugoMeet | Web | 1,935 views on YouTube, in English (1,643) and French (292), 11 stars on GitHub |
| Infinite terrain | Games & graphics | 9,398 views on YouTube |

- **UnrealVsCodeHelper.** VS Code tools for Unreal Engine: buttons to build and launch, search in the Unreal docs, and a shortcut between header and source files.
- **HugoMeet.** Video calls in the browser, where the owner of a room approves who enters. I made it to learn WebRTC. Link: "Try HugoMeet".
- **Infinite terrain.** An endless landscape for Unreal Engine. The ground is generated around the player with an octree and marching cubes.

## Open source contributions

Line under the heading: "Changes merged into other people's projects."

| Project | What it is | What Hugo changed | Merged work |
| --- | --- | --- | --- |
| Bevy's editor prototypes | Editor for a Rust game engine | The asset browser, a scroll box, the project launcher and fixes for Linux. | [11 merged changes](https://github.com/bevyengine/bevy_editor_prototypes/pulls?q=is%3Apr+is%3Amerged+author%3Ahcabel), Oct to Nov 2024 |
| RMK | Keyboard firmware in Rust | A fix for the Bluetooth serial number on ESP32 boards. | [1 merged change](https://github.com/haobogu/rmk/pull/265), Feb 2025 |
| LibreHardwareMonitor | Hardware monitor for Windows | The sensor column now grows with the window, and each session can have its own log file. | [1 merged change](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/pull/1397), Aug 2024 |

The editor prototypes are in a separate repository from the Bevy engine.

## Contact

"Write to me in English or in French." Then work@hugocabel.com (the address on the resume), GitHub, LinkedIn and YouTube. The introduction shows the first three as well.
