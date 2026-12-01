# Changelog

All notable changes to this component are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this component
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-02-24

### Added

- `label` attribute, giving a toggle with no projected text an accessible name.
- `track` and `thumb` parts, so a consumer can restyle the control from outside
  the shadow root.

## [1.2.0] - 2026-01-19

### Changed

- Semantics moved from attributes to `ElementInternals`, so a consumer can
  override `role` or `aria-checked` without the component overwriting them on
  the next render.

## [1.1.0] - 2025-12-08

### Added

- `disabled` attribute, which dims the toggle and blocks activation.

## [1.0.0] - 2025-11-03

### Added

- Initial release.
