# Spec Delta

## Purpose

Lets a visitor open any line of the timeline and read what it was, why it was made and what state it is in, without leaving the page.

## ADDED Requirements

### Requirement: Details open under the line

Opening an entry SHALL show its details directly under its line, on the same page. Several entries SHALL be able to stay open at the same time.

#### Scenario: Opening an entry

- **WHEN** a visitor selects a line
- **THEN** its details open right under it
- **AND** the lines above it do not move

#### Scenario: Comparing two projects

- **WHEN** a visitor opens an entry while another one is open
- **THEN** both stay open
- **AND** on a wide screen, one control closes them all

#### Scenario: Nothing selected yet

- **WHEN** the page opens without the address of an entry
- **THEN** every line is closed

### Requirement: Content of the details

Project details SHALL say what Hugo did, why the project was made when the reason is not obvious, and its status. They SHALL link to the code, the demo or the video when these are public. They SHALL NOT repeat the few words already shown on the line.

#### Scenario: Project with a video in two languages

- **WHEN** a project has a French and an English video
- **THEN** the link opens the video in the language of the page

#### Scenario: Project with a picture

- **WHEN** a public picture of the project exists
- **THEN** it is shown beside the text on a wide screen and under it on a phone
- **AND** it has a description for people who cannot see it

### Requirement: Honest status

Each project SHALL have one status: released, in progress, experiment, school project or contribution. A project made to learn or to try something SHALL be an experiment, even if it is still online. An unfinished project SHALL NOT be presented as finished.

#### Scenario: Unfinished project

- **WHEN** a visitor opens a project that was never finished
- **THEN** the text says that it isn't finished

#### Scenario: Experiment that still works

- **WHEN** a visitor opens "HugoMeet"
- **THEN** its status is "experiment, still online"
- **AND** the text says what it was made to learn

#### Scenario: School project

- **WHEN** a project started as a school exercise
- **THEN** its status is "school project"
- **AND** the text says what went beyond the exercise

### Requirement: Private code

When the repository of a project is private, the details SHALL say so and SHALL NOT show a link to it.

#### Scenario: Opening a private project

- **WHEN** a visitor opens a project whose repository is private
- **THEN** the details say "The code is private"

#### Scenario: Project without a repository

- **WHEN** the code of a project is not online anywhere
- **THEN** the details show no link to code and say nothing about it

### Requirement: Work entries stay general

The details of a job SHALL be at most three sentences and SHALL contain only public facts and general descriptions of the work. The role on its line SHALL be the official title of that job.

#### Scenario: Opening a current or past job

- **WHEN** a visitor opens a job
- **THEN** no figure, screenshot, client name or internal project name appears

#### Scenario: Leading without the title

- **WHEN** Hugo leads projects in a job whose official title does not say so
- **THEN** the details describe the activity
- **AND** "lead" does not appear in the role

### Requirement: Address of an entry

Every entry SHALL have an address that opens the page with that entry open.

#### Scenario: Sharing a project

- **WHEN** someone opens the address of an entry
- **THEN** the page scrolls to that entry, and it is open

#### Scenario: Entry that is not in the first view

- **WHEN** the address names a project that is not a main one
- **THEN** all projects are shown and that entry is open

#### Scenario: Unknown entry

- **WHEN** the address names an entry that does not exist
- **THEN** the page opens with every line closed

### Requirement: Old project pages redirect

The addresses of the three project pages of the previous site SHALL redirect to the matching entry, in the same language.

#### Scenario: Following an old link

- **WHEN** a visitor opens `/fr/landing/projects/hugomeet`
- **THEN** the French page opens with HugoMeet open
