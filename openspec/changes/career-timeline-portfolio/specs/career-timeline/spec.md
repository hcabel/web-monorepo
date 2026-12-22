# Spec Delta

## Purpose

Shows on one time axis where Hugo has worked, what he has built, and how his way of writing code has changed, so that his range across software areas is visible at a glance, today and as the list grows.

## ADDED Requirements

### Requirement: Three groups on one axis

The timeline SHALL show three groups that share one year axis: work and school, projects, and how code is written. Every entry SHALL have its own line. The projects group SHALL include both personal projects and open source contributions.

#### Scenario: Comparing groups

- **WHEN** a visitor looks at any year on the axis
- **THEN** the job, the projects and the ways of writing code at that time line up vertically

#### Scenario: Periods overlap

- **WHEN** several entries cover the same months
- **THEN** each keeps its own line
- **AND** no name, date or bar covers another

### Requirement: Newest first

Work entries and projects SHALL be listed by end date, the latest first. Entries that are still going on SHALL come first. Ways of writing code SHALL be listed in the order they started.

#### Scenario: A project is added

- **WHEN** a new entry is added to the content
- **THEN** it takes its place by date
- **AND** the other entries keep their order

### Requirement: Entry information

Each line in the work and projects groups SHALL show the entry's name, a few words that say what it is, its areas and its period. A work entry SHALL show the role as these words.

#### Scenario: Visitor does not know the name

- **WHEN** a visitor who has never heard of "HugoMeet" reads its line
- **THEN** the line says "Video calls in the browser" without being opened

#### Scenario: Entry is still going on

- **WHEN** an entry has no end date
- **THEN** its bar reaches the end of the axis
- **AND** its period says "now" in English and starts with "depuis" in French

#### Scenario: Entry lasted a few days

- **WHEN** an entry is too short for its length to be seen
- **THEN** it is drawn as a point with its period beside it

### Requirement: Honest dates

A period SHALL cover the months when Hugo worked on the entry, not the months when it was available. Dates SHALL be shown to the month, or to the year when the month is not known.

#### Scenario: Project was finished but is still online

- **WHEN** a released project has not been worked on for months
- **THEN** its bar ends when the work ended
- **AND** the entry says "still online"

#### Scenario: Project was picked up again

- **WHEN** work on a project stopped for months and then resumed
- **THEN** the line shows separate bars joined by a thin line
- **AND** the period says "on and off" or "with a break"

#### Scenario: Only the year is known

- **WHEN** the month of a start or an end is not known
- **THEN** the period gives the year alone
- **AND** the bar looks paler, or fades, over that year

### Requirement: Short first view

The page SHALL open with every work entry, the main projects and every way of writing code. There SHALL be at most ten main projects. The page SHALL say how many projects exist in total and SHALL show all of them on request.

#### Scenario: Opening the page

- **WHEN** a visitor opens the page
- **THEN** only the main projects are listed under "Projects"
- **AND** the number of main projects and the number of all projects are both visible beside the heading

#### Scenario: Showing every project

- **WHEN** a visitor asks for all projects
- **THEN** the other projects appear among the main ones, at their place by date
- **AND** the visitor can go back to the main projects the same way

#### Scenario: An eleventh main project

- **WHEN** the content marks more than ten projects as main
- **THEN** the content test fails until one of them is unmarked

### Requirement: Area labels

Every work entry and project SHALL carry one main area and at most two others, taken from this list: Embedded, Web, Games & graphics, Systems, Tools, Linux.

#### Scenario: Reading an entry's areas

- **WHEN** a visitor looks at an entry
- **THEN** its main area is written as a word
- **AND** color is never the only way to tell the areas apart

### Requirement: Filter by area

A visitor SHALL be able to keep only the entries of one area. The filter SHALL show how many entries each area has.

#### Scenario: Choosing an area

- **WHEN** a visitor chooses "Tools"
- **THEN** only the work entries and projects that carry this area remain, including those the first view leaves out
- **AND** the page says how many projects remain
- **AND** each remaining line shows all its areas

#### Scenario: Area without any job

- **WHEN** no work entry carries the chosen area
- **THEN** the work group is not shown

#### Scenario: Going back to everything

- **WHEN** a visitor chooses "All areas"
- **THEN** the list is the same as before the filter

### Requirement: Years stay in view

The years SHALL stay visible while a visitor scrolls through the timeline.

#### Scenario: Scrolling a long list

- **WHEN** the top of the timeline has scrolled out of the screen
- **THEN** the years are still shown above the lines and still line up with the bars

### Requirement: Period marked across the timeline

When a visitor points at a line, focuses it or opens it, the months of that entry SHALL be marked on every line of the timeline.

#### Scenario: Finding the job behind a project

- **WHEN** a visitor points at "HugoMeet"
- **THEN** October 2021 to March 2022 is marked across the timeline
- **AND** the visitor sees that it crosses MADO XR, 42 Paris and "By hand"

### Requirement: Room to grow

The timeline SHALL stay readable with 40 projects and 15 years, without any change to its layout.

#### Scenario: Five more years of projects

- **WHEN** the timeline is filled with twenty sample projects up to 2031
- **THEN** the first view has no more lines than the main project limit allows
- **AND** no text overlaps another text or a bar at any width from 320 px to 1920 px
- **AND** no year label touches the next one

#### Scenario: Long entry leaves no room for its dates

- **WHEN** a bar leaves too little room for its period on both sides
- **THEN** the period is written above the bar
- **AND** it does not go past the ends of the axis

### Requirement: Open source is recognizable

A contribution to someone else's project SHALL be marked "open source" on its line.

#### Scenario: Personal project with public code

- **WHEN** an entry is Hugo's own project and its code is public
- **THEN** it is not marked as a contribution
- **AND** its details link to the code

### Requirement: How code is written

The third group SHALL show dated ways of writing code: by hand, autocompletion, coding agents, and own skills and harness. Each line SHALL run from its start to today. The group SHALL come last, SHALL be visually lighter than the others and SHALL state facts only.

#### Scenario: Ways add up

- **WHEN** a new way of writing code starts
- **THEN** the lines of the earlier ways continue
- **AND** nothing claims that Hugo stopped reviewing code or writing it by hand

### Requirement: Small screens

On a screen too narrow for the wide layout, each line SHALL keep its texts and show its bar below them, on the same year axis.

#### Scenario: Opening the site on a phone

- **WHEN** the page is opened on a 375 px wide screen
- **THEN** every line shows its name, its few words, its main area, its period and its bar
- **AND** the page never scrolls sideways
- **AND** every line, filter and button is at least 44 px high

### Requirement: Keyboard and screen readers

Every line and every filter SHALL be usable with a keyboard and SHALL be announced with its name, its few words, its areas and its period.

#### Scenario: Moving with the keyboard

- **WHEN** a visitor moves through the timeline with the Tab key
- **THEN** the lines receive focus in the order they are shown, with a visible outline
- **AND** Enter opens the focused line and closes it again
