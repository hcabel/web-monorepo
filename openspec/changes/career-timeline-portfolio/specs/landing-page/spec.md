# Spec Delta

## Purpose

Gives a visitor one page that says who Hugo is, shows the range of his work, and lets them get in touch, in French or in English.

## ADDED Requirements

### Requirement: Front page order

The front page SHALL contain, in this order: the introduction, the timeline, the highlighted projects, the open source contributions, and the contact links.

#### Scenario: Visitor scrolls the whole page

- **WHEN** a visitor scrolls from the top to the bottom of the front page
- **THEN** the sections appear in the required order
- **AND** no scroll effect takes control of the scroll speed or position

### Requirement: Introduction

The introduction SHALL give Hugo's name, "Software engineer" as his role, and a text of at most 60 words. It SHALL NOT claim a job title that he does not hold today, and SHALL mention AI in one sentence at most.

#### Scenario: Visitor reads only the first screen

- **WHEN** the page opens on a laptop or on a phone
- **THEN** the name, the role and the introduction are visible without scrolling

#### Scenario: Leading projects is mentioned

- **WHEN** the introduction says that Hugo leads projects
- **THEN** it describes the activity
- **AND** it does not present "lead" as a job title

### Requirement: Menu

The top of the page SHALL offer links to the timeline, the highlighted projects, the open source contributions, the contact links and the same page in the other language.

#### Scenario: Visitor in a hurry

- **WHEN** a visitor selects "Highlights" at the top of the page
- **THEN** the highlighted projects are on screen

### Requirement: Contact links

The page SHALL end with an email address and links to GitHub, LinkedIn and YouTube. The introduction SHALL offer the first three as well.

#### Scenario: Visitor wants to write

- **WHEN** a visitor reaches the end of the page
- **THEN** the email address is readable as text and opens the mail app when activated

### Requirement: French and English

Every text on the page SHALL exist in French and in English, with the same facts in both.

#### Scenario: Visitor changes language

- **WHEN** a visitor with an entry open in French switches to English
- **THEN** the same entry is open in English

#### Scenario: Browser prefers an unsupported language

- **WHEN** a visitor whose browser asks for neither French nor English opens the site
- **THEN** the page opens in English

### Requirement: Existing addresses keep working

Every external redirect and hidden page that works before this change SHALL still work after it.

#### Scenario: Old redirect is used

- **WHEN** a visitor opens `/redirects/unreal-vscode-helper`
- **THEN** the VS Code Marketplace page opens, as before

### Requirement: Fast and readable first

The introduction and the timeline entries SHALL be readable before any script has run. The largest element of the first screen SHALL appear within 2.5 seconds in a simulated mobile test.

#### Scenario: Scripts are blocked

- **WHEN** the page is opened with scripts disabled
- **THEN** every line can still be opened and read
- **AND** the area filter and the choice between main and all projects still work
