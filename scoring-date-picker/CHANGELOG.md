# Changelog

All notable changes to this component are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this package
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-02-10

### Added

- `loadAvailability` for resolving selectable days per month, with loading,
  empty and error states.
- `onClose`, so callers can react to the calendar closing without a date.

## [1.1.0] - 2026-01-20

### Added

- `locale`, used for the month heading, the day numbers and the plural form of
  the availability count.

### Fixed

- Focus is now returned to the trigger when the calendar closes.

## [1.0.0] - 2025-11-30

### Added

- Initial release. Controlled and uncontrolled usage, form integration, and a
  keyboard-operable calendar.
