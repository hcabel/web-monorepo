# Spec Delta

## Purpose

Points a visitor in a hurry to the few projects whose results they can check for themselves, and shows precisely what Hugo contributed to other people's projects.

## ADDED Requirements

### Requirement: Highlighted projects

The page SHALL highlight three personal projects. Each one SHALL have a different main area and at least one public number.

#### Scenario: Visitor compares the highlights

- **WHEN** a visitor looks at the highlighted projects
- **THEN** each shows a picture, its name, its main area, its period, a short text and its public numbers
- **AND** no two of them have the same main area

#### Scenario: Visitor wants to see the project

- **WHEN** a visitor follows the source of a number
- **THEN** the project's own page opens there, such as the VS Code Marketplace, the video or the repository

#### Scenario: Project has a live demo

- **WHEN** a highlighted project can be tried online
- **THEN** the highlight links to it

### Requirement: Public numbers

Every number shown SHALL come from a public source, SHALL link to that source, and SHALL be refreshed at least once a day.

#### Scenario: Number is available

- **WHEN** the cached value of a number is available
- **THEN** it is shown with its meaning and its source, such as "installs on the VS Code Marketplace", and links to that source

#### Scenario: Number adds up several sources

- **WHEN** a number is the total of two videos
- **THEN** both videos are linked

#### Scenario: Number is missing

- **WHEN** a number has never been fetched or its source is unavailable
- **THEN** the last known value is shown, or the number is left out if there is none
- **AND** a missing number is never shown as `0`

### Requirement: Open source contributions

The page SHALL list contributions to other people's projects separately from Hugo's own projects. Each one SHALL name the exact repository, say what was changed, and link to the public record of the change.

#### Scenario: Contribution to a related repository

- **WHEN** the work was merged in a repository that is separate from the main project
- **THEN** that repository is named, such as "Bevy's editor prototypes"
- **AND** the text does not claim a contribution to the main project

#### Scenario: Small contribution

- **WHEN** a contribution is a single fix
- **THEN** the text says that it is one fix
