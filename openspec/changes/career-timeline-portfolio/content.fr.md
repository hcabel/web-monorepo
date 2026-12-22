# French texts

The French side of `content.md`, in the same order. Areas, sources and links are the same. This is a first version, and Hugo has not read it yet. His corrections go here. The same texts are in `mockup/src/entries.json`, as data.

## Introduction

> **Hugo Cabel, ingénieur logiciel**
>
> J’ai écrit des firmwares, des outils pour le jeu vidéo, des applications web et un moteur voxel, en grande partie à la main. Aujourd’hui, je passe plus de temps sur l’architecture et sur les projets que je mène. L’IA écrit une bonne partie du code. Je décide comment il doit fonctionner, et je le relis.

## Areas

| English | French |
| --- | --- |
| Games & graphics | Jeux et graphismes |
| Systems | Systèmes |
| Tools | Outils |
| Web | Web |
| Embedded | Embarqué |
| Linux | Linux |

## Work and school

| Entry | Period | Role |
| --- | --- | --- |
| Aive | Depuis oct. 2025 | Ingénieur back-end |
| Mighty Games | Oct. 2023 à mai 2025 | Programmeur système |
| MADO XR | Mars 2021 à mars 2023 | Lead software engineer |
| 42 Paris | Janv. 2019 à 2023 | École de programmation |

- **Aive.** Le back-end d’une plateforme vidéo qui utilise l’IA, écrit en Go. J’ai repris le pipeline FFmpeg qui génère les vidéos et automatisé les déploiements. Je mène aussi des fonctionnalités, de la conception à la mise en production.
- **Mighty Games.** Des bots qui testent les jeux d’autres studios, en C++ et en C#. J’ai conçu un petit langage pour décrire les combos des jeux de combat, et le code qui les joue dans le jeu. J’ai aussi développé un système de navigation qui fonctionne dans différents types de jeux.
- **MADO XR.** J’ai dirigé le développement d’une plateforme de streaming de jeux et de production virtuelle. J’ai réalisé le streaming en WebRTC, l’API et deux plugins Unreal, dont un qui communique avec de vraies caméras. J’ai aussi formé des développeurs juniors et participé aux recrutements.
- **42 Paris.** Une école de programmation sans professeurs ni cours, où j’ai appris le C et la programmation système en réalisant des projets. J’ai réussi la « piscine », un mois de sélection, en janvier 2019 et j’ai commencé au printemps. J’y ai obtenu le titre d’*Architecte en technologie du numérique*.

## Projects

| English name | French name | Period | In a few words | Status |
| --- | --- | --- | --- | --- |
| Split keyboard | Clavier split | Depuis avr. 2024, par intermittence | Avec mon propre firmware en Rust | En cours |
| Linux setup | Configuration Linux | Depuis mars 2023 | Neovim, Hyprland et NixOS | En cours |
| hugocabel.com | hugocabel.com | Depuis sept. 2022, avec une pause | Ce site | Publié |
| Bofus | Bofus | Mai 2025 à août 2026, par intermittence | Refaire Dofus en Rust | Expérimentation |
| RMK | RMK | Févr. 2025, open source | Firmware de clavier en Rust | Contribution open source |
| Bevy’s editor prototypes | Prototypes de l’éditeur Bevy | Oct. à nov. 2024, open source | 11 modifications intégrées | Contribution open source |
| LibreHardwareMonitor | LibreHardwareMonitor | Août 2024, open source | Suivi du matériel sous Windows | Contribution open source |
| OpenVoxel | OpenVoxel | Mars 2023 à janv. 2024 | Moteur voxel en C++, puis en Rust | Expérimentation |
| `std::format` highlighter | Coloration de `std::format` | Août 2023 | Extension pour VS Code | Publié |
| UnrealVsCodeHelper | UnrealVsCodeHelper | Mai à août 2022, toujours en ligne | Outils VS Code pour Unreal Engine | Publié, toujours en ligne |
| Multiplayer matchmaking | Matchmaking multijoueur | Août à sept. 2022 | Salons pour un jeu Unreal | Expérimentation |
| HugoMeet | HugoMeet | Oct. 2021 à mars 2022, toujours en ligne | Visioconférence dans le navigateur | Expérimentation, toujours en ligne |
| Army challenge with HEC | Challenge armée avec HEC | Juil. 2021 | Actualités publiques en graphiques | Expérimentation |
| Ray tracer | Ray tracer | Sept. 2020 à févr. 2021 | Rendu en C, avec des fractales 3D | Projet d’école |
| Infinite terrain | Terrain infini | Juil. à août 2020 | Paysage sans fin pour Unreal | Expérimentation |
| FDF | FDF | Mai à juin 2019 | Cartes de relief dessinées en 3D | Projet d’école |

- **Clavier split.** En avril 2024, j’ai assemblé un Corne, un modèle libre dont les 42 touches sont réparties en deux moitiés. Une version Bluetooth a suivi en août 2025. Depuis décembre 2025, j’écris mon propre firmware, qui n’est pas encore terminé.
- **Configuration Linux.** Ma configuration Neovim est dans Git depuis mars 2023. Hyprland a suivi en 2024 et NixOS en 2026. Toute la machine peut maintenant être reconstruite à partir d’un seul dépôt.
- **hugocabel.com.** Je l’ai construit de septembre 2022 à février 2023, puis repris en mars 2026. Un script récupère les installations, les étoiles et les vues des vidéos, et une petite API les transmet à la page.
- **Bofus.** J’ai commencé par la première zone du jeu, Incarnam, pour essayer le moteur Bevy. Les joueurs se connectent directement entre eux. Le projet n’est pas terminé.
- **RMK.** Une correction du numéro de série Bluetooth sur les cartes ESP32.
- **Prototypes de l’éditeur Bevy.** J’ai travaillé sur le navigateur d’assets, une zone de défilement, le lanceur de projets et des corrections pour Linux, dans le dépôt où se prépare un éditeur pour le moteur de jeu Bevy.
- **LibreHardwareMonitor.** La colonne des capteurs s’agrandit maintenant avec la fenêtre, et chaque session peut avoir son propre fichier journal.
- **OpenVoxel.** Le rendu se fait en ray tracing sur la carte graphique, et le moteur a son propre outil de compilation et sa propre bibliothèque d’interface. Je l’ai écrit en C++, puis recommencé en Rust. Aucune des deux versions n’est terminée.
- **Coloration de `std::format`.** Elle colore les emplacements des valeurs dans les chaînes `std::format` de C++.
- **UnrealVsCodeHelper.** Des boutons pour compiler et lancer, une recherche dans la documentation d’Unreal et un raccourci entre les fichiers d’en-tête et les fichiers source. Il remplace des fichiers de lancement à modifier à la main.
- **Matchmaking multijoueur.** Les joueurs ouvrent un salon, en cherchent un ou en rejoignent un, grâce aux sessions en ligne d’Unreal.
- **HugoMeet.** Le propriétaire d’un salon choisit qui peut entrer. Je l’ai fait pour apprendre WebRTC, parce que j’avais quelque chose de similaire à construire, puis je l’ai expliqué dans deux vidéos.
- **Challenge armée avec HEC.** Un prototype pour un challenge entre 42, HEC et l’École de Guerre. Il collectait des actualités de sources publiques et montrait ce qui en ressortait.
- **Ray tracer.** C’était au départ un projet de 42. J’y ai ajouté une deuxième version qui tourne sur la carte graphique, les fractales et un éditeur de scènes.
- **Terrain infini.** Le sol est généré autour du joueur avec un octree et des marching cubes. Le projet m’a pris environ un mois, et il est devenu ma première vidéo.
- **FDF.** Mon premier projet graphique, fait en C avec un camarade. On peut tourner le modèle en fil de fer, zoomer et changer ses couleurs. La rotation utilise des matrices, ce qui allait plus loin que le sujet.

## How I write code

| From | Way of writing code | Text |
| --- | --- | --- |
| Depuis 2019 | À la main | J’ai appris à programmer comme ça, en commençant par le C. C’est encore comme ça que je relis le code. |
| Depuis févr. 2023 | Autocomplétion | GitHub Copilot, qui propose la suite du code pendant que j’écris. |
| Depuis mars 2026 | Agents de code | D’abord l’agent de Copilot, puis Claude Code depuis août 2026. L’agent écrit le code. Je décide comment il doit fonctionner, et je le relis. |
| Depuis déc. 2026 | Mes propres skills et harness | Des instructions et des vérifications que j’écris une fois et que je partage entre mes projets, pour que chaque agent suive les mêmes règles. Chaque changement commence par une spec, et je mène deux ou trois tâches à la fois. |

## Highlights

- **UnrealVsCodeHelper.** Des outils VS Code pour Unreal Engine : des boutons pour compiler et lancer, une recherche dans la documentation d’Unreal et un raccourci entre les fichiers d’en-tête et les fichiers source.
- **HugoMeet.** Des appels vidéo dans le navigateur, où le propriétaire d’un salon choisit qui peut entrer. Je l’ai fait pour apprendre WebRTC. Link: "Essayer HugoMeet".
- **Terrain infini.** Un paysage sans fin pour Unreal Engine. Le sol est généré autour du joueur avec un octree et des marching cubes.

## Open source contributions

Line under the heading: "Mes modifications intégrées aux projets d’autres personnes."

| Project | What it is | What Hugo changed | Period |
| --- | --- | --- | --- |
| Prototypes de l’éditeur Bevy | Éditeur pour un moteur de jeu en Rust | Le navigateur d’assets, une zone de défilement, le lanceur de projets et des corrections pour Linux. | Oct. à nov. 2024 |
| RMK | Firmware de clavier en Rust | Une correction du numéro de série Bluetooth sur les cartes ESP32. | Févr. 2025 |
| LibreHardwareMonitor | Suivi du matériel sous Windows | La colonne des capteurs s’agrandit maintenant avec la fenêtre, et chaque session peut avoir son propre fichier journal. | Août 2024 |

## Picture descriptions

| Picture | English | French |
| --- | --- | --- |
| `uvch.webp` | VS Code with the UnrealVsCodeHelper panel on the left, C++ code in the middle and the Unreal documentation on the right | VS Code avec le panneau d’UnrealVsCodeHelper à gauche, du code C++ au milieu et la documentation d’Unreal à droite |
| `hugomeet.webp` | A HugoMeet call between two people, with a third person asking to join | Un appel HugoMeet entre deux personnes, et une troisième qui demande à entrer |
| `raytracer.webp` | A scene drawn by the ray tracer: four pillars, a cone and a cube in a red room | Une scène dessinée par le ray tracer : quatre piliers, un cône et un cube dans une pièce rouge |
| `terrain.webp` | A block of generated land with arches, grass and water | Un bloc de terrain généré, avec des arches, de l’herbe et de l’eau |
| `fdf.webp` | The number 42 drawn as a wireframe, seen at an angle | Le nombre 42 dessiné en fil de fer, vu de biais |

## Words of the interface

| English | French |
| --- | --- |
| On this page | Sur cette page |
| Timeline | Parcours |
| Open a line to read about it. | Ouvrez une ligne pour en savoir plus. |
| Show one area | Afficher un seul domaine |
| All areas | Tous les domaines |
| Close all | Tout fermer |
| Work and school | Travail et école |
| Projects | Projets |
| Which projects | Quels projets |
| Main {n} | Principaux {n} |
| All {n} | Tous {n} |
| Show {n} more projects | Afficher {n} autres projets |
| Show main projects only | Afficher seulement les principaux |
| {n} of {total} | {n} sur {total} |
| How I write code | Comment j’écris du code |
| The code is private | Le code est privé |
| Highlights | À la une |
| Open source | Open source |
| 1 merged change | 1 modification intégrée |
| {n} merged changes | {n} modifications intégrées |
| Contact | Contact |
| Write to me in English or in French. | Écrivez-moi en français ou en anglais. |
| Code on GitHub | Code sur GitHub |
| Neovim configuration | Configuration Neovim |
| The change on GitHub | La modification sur GitHub |
| The 11 changes on GitHub | Les 11 modifications sur GitHub |
| C++ version on GitHub | Version C++ sur GitHub |
| VS Code Marketplace | VS Code Marketplace |
| Video | Vidéo |
| installs on the VS Code Marketplace | installations sur le VS Code Marketplace |
| installs | installations |
| views on YouTube | vues sur YouTube |
| video views | vues |
| stars on GitHub | étoiles sur GitHub |
| GitHub stars | étoiles GitHub |
| Try it | L’essayer |
| views on YouTube, in English and French | vues sur YouTube, en anglais et en français |
