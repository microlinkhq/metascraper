# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.15](https://github.com/microlinkhq/metascraper/compare/v7.0.14...v7.0.15) (2026-12-31)

**Note:** Version bump only for package metascraper

## [7.0.14](https://github.com/microlinkhq/metascraper/compare/v7.0.13...v7.0.14) (2026-12-31)

**Note:** Version bump only for package metascraper

## [7.0.13](https://github.com/microlinkhq/metascraper/compare/v7.0.12...v7.0.13) (2026-12-30)

**Note:** Version bump only for package metascraper

## [7.0.10](https://github.com/microlinkhq/metascraper/compare/v7.0.9...v7.0.10) (2026-12-30)

**Note:** Version bump only for package metascraper

## [7.0.9](https://github.com/microlinkhq/metascraper/compare/v7.0.8...v7.0.9) (2026-12-28)

**Note:** Version bump only for package metascraper

## [7.0.8](https://github.com/microlinkhq/metascraper/compare/v7.0.7...v7.0.8) (2026-12-28)

**Note:** Version bump only for package metascraper

## [7.0.7](https://github.com/microlinkhq/metascraper/compare/v7.0.6...v7.0.7) (2026-12-28)

### Performance Improvements

* search the document once for its meta and itemprop tags ([#989](https://github.com/microlinkhq/metascraper/issues/989)) ([f988758](https://github.com/microlinkhq/metascraper/commit/f988758d850d01c002d7c9bc6df61725f3bbd386))

## [7.0.6](https://github.com/microlinkhq/metascraper/compare/v7.0.5...v7.0.6) (2026-12-28)

**Note:** Version bump only for package metascraper

## [7.0.5](https://github.com/microlinkhq/metascraper/compare/v7.0.4...v7.0.5) (2026-12-28)

**Note:** Version bump only for package metascraper

## [7.0.4](https://github.com/microlinkhq/metascraper/compare/v7.0.3...v7.0.4) (2026-12-27)

### Bug Fixes

* **metascraper:** look rules up by own property ([#988](https://github.com/microlinkhq/metascraper/issues/988)) ([ba9ef27](https://github.com/microlinkhq/metascraper/commit/ba9ef27e7613e7da197c8be7f02a2bf548c94a80))

## [7.0.3](https://github.com/microlinkhq/metascraper/compare/v7.0.2...v7.0.3) (2026-12-27)

**Note:** Version bump only for package metascraper

## [7.0.2](https://github.com/microlinkhq/metascraper/compare/v7.0.1...v7.0.2) (2026-12-27)

**Note:** Version bump only for package metascraper

## [7.0.1](https://github.com/microlinkhq/metascraper/compare/v7.0.0...v7.0.1) (2026-12-26)

**Note:** Version bump only for package metascraper

# [7.0.0](https://github.com/microlinkhq/metascraper/compare/v6.0.12...v7.0.0) (2026-12-25)

**Note:** Version bump only for package metascraper

## [6.0.11](https://github.com/microlinkhq/metascraper/compare/v6.0.10...v6.0.11) (2026-12-22)

**Note:** Version bump only for package metascraper

## [6.0.10](https://github.com/microlinkhq/metascraper/compare/v6.0.9...v6.0.10) (2026-12-22)

**Note:** Version bump only for package metascraper

## [6.0.9](https://github.com/microlinkhq/metascraper/compare/v6.0.8...v6.0.9) (2026-12-19)

**Note:** Version bump only for package metascraper

## [6.0.7](https://github.com/microlinkhq/metascraper/compare/v6.0.6...v6.0.7) (2026-12-12)

**Note:** Version bump only for package metascraper

## [6.0.6](https://github.com/microlinkhq/metascraper/compare/v6.0.5...v6.0.6) (2026-12-12)

**Note:** Version bump only for package metascraper

## [6.0.5](https://github.com/microlinkhq/metascraper/compare/v6.0.4...v6.0.5) (2026-12-10)

**Note:** Version bump only for package metascraper

## [6.0.4](https://github.com/microlinkhq/metascraper/compare/v6.0.3...v6.0.4) (2026-12-10)

**Note:** Version bump only for package metascraper

## [6.0.2](https://github.com/microlinkhq/metascraper/compare/v6.0.1...v6.0.2) (2026-12-10)

**Note:** Version bump only for package metascraper

## [6.0.1](https://github.com/microlinkhq/metascraper/compare/v6.0.0...v6.0.1) (2026-12-10)

### Bug Fixes

* **helpers:** skip a throwing rule and try the next one ([#954](https://github.com/microlinkhq/metascraper/issues/954)) ([88572e7](https://github.com/microlinkhq/metascraper/commit/88572e7762750b4976a9c8e03317bf32a7c9b846)), closes [#922](https://github.com/microlinkhq/metascraper/issues/922)

# [6.0.0](https://github.com/microlinkhq/metascraper/compare/v5.61.1...v6.0.0) (2026-12-10)

* refactor!: drop public surface nothing imports (#955) ([5ee1138](https://github.com/microlinkhq/metascraper/commit/5ee113814a8c8d44bc081fb426457b00ac50c385)), references [#955](https://github.com/microlinkhq/metascraper/issues/955) [#935](https://github.com/microlinkhq/metascraper/issues/935) [#867](https://github.com/microlinkhq/metascraper/issues/867)

### BREAKING CHANGES

* @metascraper/helpers no longer exports absoluteUrl,
  fileExtension, isAudioUrl, isAuthor, isImageExtension, isImageUrl,
  isMediaExtension, isPdfExtension, isString, isVideoUrl, jsonld or
  titleize. Use lodash's isString, and isMediaUrl or extension for media
  checks.
* a rule bundle with a `validate` key throws a TypeError
  when it is loaded (or passed inline as `rules`). Pass `validate` to the
  scrape call instead: metascraper({ url, html, validate }).
* metascraper-publisher no longer exports getFromTitle.
* metascraper-reddit no longer exports previewUrl.
* the media-provider options cacheDir, getProxy and gotOpts
  are removed from the types. Set yt-dlp's cache directory with

## [5.61.1](https://github.com/microlinkhq/metascraper/compare/v5.61.0...v5.61.1) (2026-12-10)

**Note:** Version bump only for package metascraper

# [5.61.0](https://github.com/microlinkhq/metascraper/compare/v5.60.13...v5.61.0) (2026-12-10)

**Note:** Version bump only for package metascraper

## [5.60.13](https://github.com/microlinkhq/metascraper/compare/v5.60.12...v5.60.13) (2026-12-10)

**Note:** Version bump only for package metascraper

## [5.60.7](https://github.com/microlinkhq/metascraper/compare/v5.60.6...v5.60.7) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.60.4](https://github.com/microlinkhq/metascraper/compare/v5.60.3...v5.60.4) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.60.3](https://github.com/microlinkhq/metascraper/compare/v5.60.2...v5.60.3) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.60.2](https://github.com/microlinkhq/metascraper/compare/v5.60.1...v5.60.2) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.60.1](https://github.com/microlinkhq/metascraper/compare/v5.60.0...v5.60.1) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.59.7](https://github.com/microlinkhq/metascraper/compare/v5.59.6...v5.59.7) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.59.6](https://github.com/microlinkhq/metascraper/compare/v5.59.5...v5.59.6) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.59.5](https://github.com/microlinkhq/metascraper/compare/v5.59.4...v5.59.5) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.59.4](https://github.com/microlinkhq/metascraper/compare/v5.59.3...v5.59.4) (2026-12-09)

**Note:** Version bump only for package metascraper

## [5.59.3](https://github.com/microlinkhq/metascraper/compare/v5.59.2...v5.59.3) (2026-12-06)

**Note:** Version bump only for package metascraper

## [5.59.2](https://github.com/microlinkhq/metascraper/compare/v5.59.1...v5.59.2) (2026-12-06)

### Bug Fixes

* **image:** skip beacons, placeholders and hidden imgs ([#902](https://github.com/microlinkhq/metascraper/issues/902)) ([6f5db1a](https://github.com/microlinkhq/metascraper/commit/6f5db1a8fa008a8af770461670e6b167ad74f17e)), closes [#899](https://github.com/microlinkhq/metascraper/issues/899) [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904)

## [5.58.13](https://github.com/microlinkhq/metascraper/compare/v5.58.12...v5.58.13) (2026-12-05)

**Note:** Version bump only for package metascraper

## [5.58.11](https://github.com/microlinkhq/metascraper/compare/v5.58.10...v5.58.11) (2026-11-30)

**Note:** Version bump only for package metascraper

## [5.58.10](https://github.com/microlinkhq/metascraper/compare/v5.58.9...v5.58.10) (2026-11-26)

**Note:** Version bump only for package metascraper

## [5.58.7](https://github.com/microlinkhq/metascraper/compare/v5.58.6...v5.58.7) (2026-11-15)

**Note:** Version bump only for package metascraper

## [5.58.6](https://github.com/microlinkhq/metascraper/compare/v5.58.5...v5.58.6) (2026-11-08)

### Bug Fixes

* **metascraper:** log rule values without a string form ([#890](https://github.com/microlinkhq/metascraper/issues/890)) ([0566137](https://github.com/microlinkhq/metascraper/commit/05661376157826296c232627e5f02cdbc3f23a85))

## [5.58.5](https://github.com/microlinkhq/metascraper/compare/v5.58.4...v5.58.5) (2026-10-15)

### Bug Fixes

* **metascraper-author:** make strict guard await its rule ([#888](https://github.com/microlinkhq/metascraper/issues/888)) ([c1188fc](https://github.com/microlinkhq/metascraper/commit/c1188fc243fe5b52618e1f542f0bec793c16e7d2)), closes [#887](https://github.com/microlinkhq/metascraper/issues/887)

## [5.58.4](https://github.com/microlinkhq/metascraper/compare/v5.58.3...v5.58.4) (2026-10-09)

**Note:** Version bump only for package metascraper

## [5.58.1](https://github.com/microlinkhq/metascraper/compare/v5.58.0...v5.58.1) (2026-09-17)

### Bug Fixes

* use @kikobeats/got to support Node.js 24.20 ([#881](https://github.com/microlinkhq/metascraper/issues/881)) ([41a626b](https://github.com/microlinkhq/metascraper/commit/41a626b911a7e5297e6b0854c109a54ec8e765d7)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

# [5.57.0](https://github.com/microlinkhq/metascraper/compare/v5.56.2...v5.57.0) (2026-08-19)

### Features

* add metascraper-imdb ([#876](https://github.com/microlinkhq/metascraper/issues/876)) ([b10eabb](https://github.com/microlinkhq/metascraper/commit/b10eabb0c36009f35c5ce6be0cb63057b42d5aa1))

## [5.56.2](https://github.com/microlinkhq/metascraper/compare/v5.56.1...v5.56.2) (2026-08-17)

**Note:** Version bump only for package metascraper

## [5.56.1](https://github.com/microlinkhq/metascraper/compare/v5.56.0...v5.56.1) (2026-08-17)

### Bug Fixes

* **author:** fall back to twitter:creator ([#874](https://github.com/microlinkhq/metascraper/issues/874)) ([d1ec557](https://github.com/microlinkhq/metascraper/commit/d1ec557fdeb1f44d3bb9f1543a88fa4d0e0055c4)), closes [#author-group](https://github.com/microlinkhq/metascraper/issues/author-group) [#author-group](https://github.com/microlinkhq/metascraper/issues/author-group)

## [5.55.2](https://github.com/microlinkhq/metascraper/compare/v5.55.1...v5.55.2) (2026-08-13)

**Note:** Version bump only for package metascraper

## [5.55.1](https://github.com/microlinkhq/metascraper/compare/v5.55.0...v5.55.1) (2026-08-10)

**Note:** Version bump only for package metascraper

# [5.55.0](https://github.com/microlinkhq/metascraper/compare/v5.54.1...v5.55.0) (2026-08-09)

### Features

* **helpers:** pass propName to validate ([#868](https://github.com/microlinkhq/metascraper/issues/868)) ([8e0a75f](https://github.com/microlinkhq/metascraper/commit/8e0a75f9d0ae5896ecae7776c5ca00ca87d954d2))

## [5.54.1](https://github.com/microlinkhq/metascraper/compare/v5.54.0...v5.54.1) (2026-08-07)

**Note:** Version bump only for package metascraper

# [5.54.0](https://github.com/microlinkhq/metascraper/compare/v5.53.1...v5.54.0) (2026-08-07)

### Features

* **helpers:** add rule-level validate (like test) ([#866](https://github.com/microlinkhq/metascraper/issues/866)) ([d40856b](https://github.com/microlinkhq/metascraper/commit/d40856b05ee271baa0322288da7d9c8f0ce68177))

# [5.53.0](https://github.com/microlinkhq/metascraper/compare/v5.52.1...v5.53.0) (2026-07-30)

**Note:** Version bump only for package metascraper

## [5.52.1](https://github.com/microlinkhq/metascraper/compare/v5.52.0...v5.52.1) (2026-07-29)

**Note:** Version bump only for package metascraper

# [5.52.0](https://github.com/microlinkhq/metascraper/compare/v5.51.2...v5.52.0) (2026-07-29)

**Note:** Version bump only for package metascraper

## [5.51.1](https://github.com/microlinkhq/metascraper/compare/v5.51.0...v5.51.1) (2026-06-19)

**Note:** Version bump only for package metascraper

## [5.50.6](https://github.com/microlinkhq/metascraper/compare/v5.50.5...v5.50.6) (2026-06-09)

**Note:** Version bump only for package metascraper

## [5.50.5](https://github.com/microlinkhq/metascraper/compare/v5.50.4...v5.50.5) (2026-06-09)

**Note:** Version bump only for package metascraper

## [5.50.3](https://github.com/microlinkhq/metascraper/compare/v5.50.2...v5.50.3) (2026-05-11)

**Note:** Version bump only for package metascraper

## [5.50.1](https://github.com/microlinkhq/metascraper/compare/v5.50.0...v5.50.1) (2026-04-14)

**Note:** Version bump only for package metascraper

# [5.50.0](https://github.com/microlinkhq/metascraper/compare/v5.49.25...v5.50.0) (2026-03-20)

### Features

* defuddle ([#829](https://github.com/microlinkhq/metascraper/issues/829)) ([eb5b8eb](https://github.com/microlinkhq/metascraper/commit/eb5b8eb4e83d1e6f9cbc03a48b16c0e90a4fa686))

## [5.49.25](https://github.com/microlinkhq/metascraper/compare/v5.49.24...v5.49.25) (2026-03-07)

### Bug Fixes

* rule error isolation ([#801](https://github.com/microlinkhq/metascraper/issues/801)) ([5c702f0](https://github.com/microlinkhq/metascraper/commit/5c702f00b56b351b8ed0b2f959682853213c58b5))

### Performance Improvements

* **metascraper:** fast-path mergeRules in common case ([#820](https://github.com/microlinkhq/metascraper/issues/820)) ([7dc559a](https://github.com/microlinkhq/metascraper/commit/7dc559ab2435b61fffa1822dd75aac9c204ee05f))
* **metascraper:** reduce getData allocations ([#827](https://github.com/microlinkhq/metascraper/issues/827)) ([5c674af](https://github.com/microlinkhq/metascraper/commit/5c674af31952a85907bb8d6fdbdb15e65d9ce2aa))

## [5.49.24](https://github.com/microlinkhq/metascraper/compare/v5.49.23...v5.49.24) (2026-02-17)

**Note:** Version bump only for package metascraper

## [5.49.23](https://github.com/microlinkhq/metascraper/compare/v5.49.22...v5.49.23) (2026-02-17)

**Note:** Version bump only for package metascraper

## [5.49.21](https://github.com/microlinkhq/metascraper/compare/v5.49.20...v5.49.21) (2026-01-27)

**Note:** Version bump only for package metascraper

## [5.49.19](https://github.com/microlinkhq/metascraper/compare/v5.49.18...v5.49.19) (2026-01-24)

**Note:** Version bump only for package metascraper

## [5.49.17](https://github.com/microlinkhq/metascraper/compare/v5.49.16...v5.49.17) (2026-01-22)

**Note:** Version bump only for package metascraper

## [5.49.16](https://github.com/microlinkhq/metascraper/compare/v5.49.15...v5.49.16) (2026-01-22)

### Bug Fixes

* **helpers:** handle invalid data uris ([#788](https://github.com/microlinkhq/metascraper/issues/788)) ([ccad74d](https://github.com/microlinkhq/metascraper/commit/ccad74db0ab4013e8c37dd2eec5ce02218f75b47))

## [5.49.15](https://github.com/microlinkhq/metascraper/compare/v5.49.14...v5.49.15) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.13](https://github.com/microlinkhq/metascraper/compare/v5.49.12...v5.49.13) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.12](https://github.com/microlinkhq/metascraper/compare/v5.49.11...v5.49.12) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.7](https://github.com/microlinkhq/metascraper/compare/v5.49.6...v5.49.7) (2025-12-03)

**Note:** Version bump only for package metascraper

## [5.49.5](https://github.com/microlinkhq/metascraper/compare/v5.49.4...v5.49.5) (2025-10-19)

**Note:** Version bump only for package metascraper

## [5.49.4](https://github.com/microlinkhq/metascraper/compare/v5.49.3...v5.49.4) (2025-09-15)

**Note:** Version bump only for package metascraper

## [5.49.2](https://github.com/microlinkhq/metascraper/compare/v5.49.1...v5.49.2) (2025-09-06)

**Note:** Version bump only for package metascraper

## [5.49.1](https://github.com/microlinkhq/metascraper/compare/v5.49.0...v5.49.1) (2025-06-28)

**Note:** Version bump only for package metascraper

# [5.49.0](https://github.com/microlinkhq/metascraper/compare/v5.48.0...v5.49.0) (2025-06-26)

### Features

* add `pickPropNames` ([010125e](https://github.com/microlinkhq/metascraper/commit/010125e4b04a3ffb6307a4f7c3515dbec33f7f27))

# [5.48.0](https://github.com/microlinkhq/metascraper/compare/v5.47.2...v5.48.0) (2025-06-26)

### Features

* omit rules names ([e2d2fa1](https://github.com/microlinkhq/metascraper/commit/e2d2fa186a3f9dcf932f9d854209b56a639533fa))

### Performance Improvements

* optimize loadRules ([31b11f0](https://github.com/microlinkhq/metascraper/commit/31b11f0b397c132510092c4af13f7f61663e0c54))

## [5.47.2](https://github.com/microlinkhq/metascraper/compare/v5.47.1...v5.47.2) (2025-06-23)

**Note:** Version bump only for package metascraper

## [5.47.1](https://github.com/microlinkhq/metascraper/compare/v5.47.0...v5.47.1) (2025-06-06)

**Note:** Version bump only for package metascraper

## [5.46.18](https://github.com/microlinkhq/metascraper/compare/v5.46.17...v5.46.18) (2025-05-25)

**Note:** Version bump only for package metascraper

## [5.46.17](https://github.com/microlinkhq/metascraper/compare/v5.46.16...v5.46.17) (2025-05-24)

**Note:** Version bump only for package metascraper

## [5.46.15](https://github.com/microlinkhq/metascraper/compare/v5.46.14...v5.46.15) (2025-05-11)

**Note:** Version bump only for package metascraper

## [5.46.14](https://github.com/microlinkhq/metascraper/compare/v5.46.13...v5.46.14) (2025-05-11)

**Note:** Version bump only for package metascraper

## [5.46.13](https://github.com/microlinkhq/metascraper/compare/v5.46.12...v5.46.13) (2025-05-07)

### Bug Fixes

* **types:** allow pkgName and test properties on Rules ([1b386cc](https://github.com/microlinkhq/metascraper/commit/1b386cc234113e78c5bf6092da113fbdad61c98d))

## [5.46.11](https://github.com/microlinkhq/metascraper/compare/v5.46.10...v5.46.11) (2025-04-04)

**Note:** Version bump only for package metascraper

## [5.46.10](https://github.com/microlinkhq/metascraper/compare/v5.46.9...v5.46.10) (2025-04-03)

**Note:** Version bump only for package metascraper

## [5.46.9](https://github.com/microlinkhq/metascraper/compare/v5.46.8...v5.46.9) (2025-03-08)

**Note:** Version bump only for package metascraper

## [5.46.7](https://github.com/microlinkhq/metascraper/compare/v5.46.6...v5.46.7) (2025-01-28)

**Note:** Version bump only for package metascraper

## [5.46.5](https://github.com/microlinkhq/metascraper/compare/v5.46.4...v5.46.5) (2025-01-19)

**Note:** Version bump only for package metascraper

## [5.46.4](https://github.com/microlinkhq/metascraper/compare/v5.46.3...v5.46.4) (2025-01-19)

**Note:** Version bump only for package metascraper

## [5.46.3](https://github.com/microlinkhq/metascraper/compare/v5.46.2...v5.46.3) (2025-01-19)

### Bug Fixes

* **metrascraper:** add pkgName type ([8b8b9d0](https://github.com/microlinkhq/metascraper/commit/8b8b9d06c8c053a844e764ed6ab5c90ab49da0ee))

## [5.46.1](https://github.com/microlinkhq/metascraper/compare/v5.46.0...v5.46.1) (2025-01-13)

**Note:** Version bump only for package metascraper

# [5.46.0-beta.0](https://github.com/microlinkhq/metascraper/compare/v5.45.29...v5.46.0-beta.0) (2025-01-10)

### Features

* add profiling support ([9370e3c](https://github.com/microlinkhq/metascraper/commit/9370e3cdde056e86dcc2d189b3b22dd01a310372))

## [5.45.28](https://github.com/microlinkhq/metascraper/compare/v5.45.27...v5.45.28) (2025-01-01)

**Note:** Version bump only for package metascraper

## [5.45.25](https://github.com/microlinkhq/metascraper/compare/v5.45.24...v5.45.25) (2024-10-18)

**Note:** Version bump only for package metascraper

## [5.45.24](https://github.com/microlinkhq/metascraper/compare/v5.45.23...v5.45.24) (2024-10-05)

**Note:** Version bump only for package metascraper

## [5.45.23](https://github.com/microlinkhq/metascraper/compare/v5.45.22...v5.45.23) (2024-08-11)

**Note:** Version bump only for package metascraper

## [5.45.22](https://github.com/microlinkhq/metascraper/compare/v5.45.21...v5.45.22) (2024-07-25)

**Note:** Version bump only for package metascraper

## [5.45.19](https://github.com/microlinkhq/metascraper/compare/v5.45.18...v5.45.19) (2024-07-03)

**Note:** Version bump only for package metascraper

## [5.45.15](https://github.com/microlinkhq/metascraper/compare/v5.45.14...v5.45.15) (2024-06-30)

**Note:** Version bump only for package metascraper

## [5.45.14](https://github.com/microlinkhq/metascraper/compare/v5.45.13...v5.45.14) (2024-06-24)

### Bug Fixes

* add htmlDom type ([7fd2bbf](https://github.com/microlinkhq/metascraper/commit/7fd2bbf0409d7b72eb2c8d22e9210b32688598b7))

## [5.45.13](https://github.com/microlinkhq/metascraper/compare/v5.45.12...v5.45.13) (2024-06-24)

**Note:** Version bump only for package metascraper

## [5.45.12](https://github.com/microlinkhq/metascraper/compare/v5.45.11...v5.45.12) (2024-06-18)

### Bug Fixes

* **logo-favicon:** verify body first character ([a3665f4](https://github.com/microlinkhq/metascraper/commit/a3665f4fd2e2ccfb16020ecebbeed23f95e66715))

## [5.45.11](https://github.com/microlinkhq/metascraper/compare/v5.45.10...v5.45.11) (2024-06-17)

### Bug Fixes

* ensure favicon detect in markup is expected content-type ([e366887](https://github.com/microlinkhq/metascraper/commit/e3668875f56dd6264615fe084c4df73acdd679d3))

## [5.45.10](https://github.com/microlinkhq/metascraper/compare/v5.45.9...v5.45.10) (2024-06-03)

**Note:** Version bump only for package metascraper

## [5.45.9](https://github.com/microlinkhq/metascraper/compare/v5.45.8...v5.45.9) (2024-05-28)

**Note:** Version bump only for package metascraper

## [5.45.8](https://github.com/microlinkhq/metascraper/compare/v5.45.7...v5.45.8) (2024-05-20)

**Note:** Version bump only for package metascraper

## [5.45.7](https://github.com/microlinkhq/metascraper/compare/v5.45.6...v5.45.7) (2024-05-20)

**Note:** Version bump only for package metascraper

## [5.45.6](https://github.com/microlinkhq/metascraper/compare/v5.45.5...v5.45.6) (2024-05-19)

**Note:** Version bump only for package metascraper

## [5.45.5](https://github.com/microlinkhq/metascraper/compare/v5.45.4...v5.45.5) (2024-04-25)

### Bug Fixes

* **publisher:** remove too generic rule ([592309e](https://github.com/microlinkhq/metascraper/commit/592309ed428b681880dc415f2ac18d60029fec66))

## [5.45.3](https://github.com/microlinkhq/metascraper/compare/v5.45.2...v5.45.3) (2024-03-23)

### Bug Fixes

* work with tsconfig `module: node16` in ESM ([7e11ac8](https://github.com/microlinkhq/metascraper/commit/7e11ac8fddb738d1764386d4e59455594f8df2b4))

## [5.45.2](https://github.com/microlinkhq/metascraper/compare/v5.45.1...v5.45.2) (2024-03-14)

**Note:** Version bump only for package metascraper

# [5.45.0](https://github.com/microlinkhq/metascraper/compare/v5.44.0...v5.45.0) (2024-02-25)

**Note:** Version bump only for package metascraper

# [5.44.0](https://github.com/microlinkhq/metascraper/compare/v5.43.7...v5.44.0) (2024-02-11)

### Bug Fixes

* linter ([f0700cf](https://github.com/microlinkhq/metascraper/commit/f0700cff8fec522fc06deaa0ab232d1769ec9a96))

## [5.43.7](https://github.com/microlinkhq/metascraper/compare/v5.43.6...v5.43.7) (2024-02-10)

**Note:** Version bump only for package metascraper

## [5.43.4](https://github.com/microlinkhq/metascraper/compare/v5.43.3...v5.43.4) (2024-01-23)

**Note:** Version bump only for package metascraper

## [5.43.3](https://github.com/microlinkhq/metascraper/compare/v5.43.2...v5.43.3) (2024-01-17)

**Note:** Version bump only for package metascraper

## [5.43.2](https://github.com/microlinkhq/metascraper/compare/v5.43.1...v5.43.2) (2024-01-06)

**Note:** Version bump only for package metascraper

## [5.43.1](https://github.com/microlinkhq/metascraper/compare/v5.43.0...v5.43.1) (2024-01-02)

**Note:** Version bump only for package metascraper

# [5.43.0](https://github.com/microlinkhq/metascraper/compare/v5.42.6...v5.43.0) (2023-12-30)

### Features

* **video:** improve iframe detection ([#683](https://github.com/microlinkhq/metascraper/issues/683)) ([49a37e5](https://github.com/microlinkhq/metascraper/commit/49a37e551f0c6aa36d746906dfdd45559f103f11))

## [5.42.5](https://github.com/microlinkhq/metascraper/compare/v5.42.4...v5.42.5) (2023-12-20)

**Note:** Version bump only for package metascraper

# [5.41.0](https://github.com/microlinkhq/metascraper/compare/v5.40.0...v5.41.0) (2023-12-07)

### Features

* better type definitions ([#673](https://github.com/microlinkhq/metascraper/issues/673)) ([c3b9b4f](https://github.com/microlinkhq/metascraper/commit/c3b9b4fd3aee3f8b802ee2b92579a8bcb806bfcc))

# [5.40.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.40.0) (2023-12-06)

### Features

* **description:** don't truncate by default ([#668](https://github.com/microlinkhq/metascraper/issues/668)) ([383d1b3](https://github.com/microlinkhq/metascraper/commit/383d1b3b2437470d8ac54877b782a1fbcb8cea13))
* **media-provider:** stream support ([#671](https://github.com/microlinkhq/metascraper/issues/671)) ([fec73f8](https://github.com/microlinkhq/metascraper/commit/fec73f80af0541ba00ecaafecd03e823c79856fc))

# [5.39.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.39.0) (2023-11-23)

### Features

* **description:** don't truncate by default ([#668](https://github.com/microlinkhq/metascraper/issues/668)) ([383d1b3](https://github.com/microlinkhq/metascraper/commit/383d1b3b2437470d8ac54877b782a1fbcb8cea13))

# [5.38.0](https://github.com/microlinkhq/metascraper/compare/v5.37.2...v5.38.0) (2023-11-09)

**Note:** Version bump only for package metascraper

## [5.37.1](https://github.com/microlinkhq/metascraper/compare/v5.37.0...v5.37.1) (2023-09-18)

**Note:** Version bump only for package metascraper

# [5.36.0](https://github.com/microlinkhq/metascraper/compare/v5.35.2...v5.36.0) (2023-08-16)

**Note:** Version bump only for package metascraper

## [5.35.2](https://github.com/microlinkhq/metascraper/compare/v5.35.1...v5.35.2) (2023-08-15)

### Bug Fixes

* **audio,video:** load twitter:player as iframe ([#655](https://github.com/microlinkhq/metascraper/issues/655)) ([1bda60a](https://github.com/microlinkhq/metascraper/commit/1bda60a8920e1d9ec6d287843b3ea243feae962e))

## [5.35.1](https://github.com/microlinkhq/metascraper/compare/v5.35.0...v5.35.1) (2023-08-10)

### Bug Fixes

* use node16 or above ([#653](https://github.com/microlinkhq/metascraper/issues/653)) ([a1ad033](https://github.com/microlinkhq/metascraper/commit/a1ad0332cc74164f40ea7e39a76e811bcfb51c7a))

# [5.35.0](https://github.com/microlinkhq/metascraper/compare/v5.34.10...v5.35.0) (2023-08-09)

**Note:** Version bump only for package metascraper

## [5.34.10](https://github.com/microlinkhq/metascraper/compare/v5.34.9...v5.34.10) (2023-07-29)

**Note:** Version bump only for package metascraper

## [5.34.9](https://github.com/microlinkhq/metascraper/compare/v5.34.8...v5.34.9) (2023-07-17)

**Note:** Version bump only for package metascraper

## [5.34.8](https://github.com/microlinkhq/metascraper/compare/v5.34.7...v5.34.8) (2023-06-27)

### Bug Fixes

* update Typescript types ([#643](https://github.com/microlinkhq/metascraper/issues/643)) ([c6e84b9](https://github.com/microlinkhq/metascraper/commit/c6e84b9c654be1e8a3acdb405f7e9fe4753a95eb))

## [5.34.7](https://github.com/microlinkhq/metascraper/compare/v5.34.6...v5.34.7) (2023-05-29)

**Note:** Version bump only for package metascraper

## [5.34.6](https://github.com/microlinkhq/metascraper/compare/v5.34.5...v5.34.6) (2023-05-26)

**Note:** Version bump only for package metascraper

## [5.34.4](https://github.com/microlinkhq/metascraper/compare/v5.34.3...v5.34.4) (2023-05-03)

**Note:** Version bump only for package metascraper

## [5.34.3](https://github.com/microlinkhq/metascraper/compare/v5.34.2...v5.34.3) (2023-04-24)

**Note:** Version bump only for package metascraper

## [5.34.2](https://github.com/microlinkhq/metascraper/compare/v5.34.1...v5.34.2) (2023-04-03)

**Note:** Version bump only for package metascraper

## [5.34.1](https://github.com/microlinkhq/metascraper/compare/v5.34.0...v5.34.1) (2023-03-29)

**Note:** Version bump only for package metascraper

# [5.34.0](https://github.com/microlinkhq/metascraper/compare/v5.33.9...v5.34.0) (2023-03-11)

### Features

* **date:** add `datePublished` and `datemodified` support ([#374](https://github.com/microlinkhq/metascraper/issues/374)) ([d219b58](https://github.com/microlinkhq/metascraper/commit/d219b58015551cf5a051942e410fb840a189738d))

## [5.33.9](https://github.com/microlinkhq/metascraper/compare/v5.33.8...v5.33.9) (2023-03-09)

**Note:** Version bump only for package metascraper

## [5.33.8](https://github.com/microlinkhq/metascraper/compare/v5.33.7...v5.33.8) (2023-02-07)

**Note:** Version bump only for package metascraper

## [5.33.7](https://github.com/microlinkhq/metascraper/compare/v5.33.6...v5.33.7) (2023-01-30)

**Note:** Version bump only for package metascraper

## [5.33.6](https://github.com/microlinkhq/metascraper/compare/v5.33.5...v5.33.6) (2023-01-27)

**Note:** Version bump only for package metascraper

## [5.33.5](https://github.com/microlinkhq/metascraper/compare/v5.33.4...v5.33.5) (2023-01-23)

**Note:** Version bump only for package metascraper

## [5.33.4](https://github.com/microlinkhq/metascraper/compare/v5.33.3...v5.33.4) (2023-01-09)

**Note:** Version bump only for package metascraper

## [5.33.3](https://github.com/microlinkhq/metascraper/compare/v5.33.2...v5.33.3) (2023-01-03)

**Note:** Version bump only for package metascraper

## [5.32.4](https://github.com/microlinkhq/metascraper/compare/v5.32.3...v5.32.4) (2022-12-30)

**Note:** Version bump only for package metascraper

## [5.32.3](https://github.com/microlinkhq/metascraper/compare/v5.32.2...v5.32.3) (2022-12-12)

**Note:** Version bump only for package metascraper

## [5.32.2](https://github.com/microlinkhq/metascraper/compare/v5.32.1...v5.32.2) (2022-11-29)

### Bug Fixes

* **logo-favicon:** ignore 3xx favicon url ([#602](https://github.com/microlinkhq/metascraper/issues/602)) ([d3477d9](https://github.com/microlinkhq/metascraper/commit/d3477d90d4307f6880e8d607e25f4fe520b1fdf8))

## [5.32.1](https://github.com/microlinkhq/metascraper/compare/v5.32.0...v5.32.1) (2022-11-21)

**Note:** Version bump only for package metascraper

# [5.32.0](https://github.com/microlinkhq/metascraper/compare/v5.31.3...v5.32.0) (2022-11-14)

### Features

* **logo:** use google logo endpoint ([#599](https://github.com/microlinkhq/metascraper/issues/599)) ([f68f93d](https://github.com/microlinkhq/metascraper/commit/f68f93d220fbbedf355b14684976aa7f77fd49cc))

## [5.31.3](https://github.com/microlinkhq/metascraper/compare/v5.31.2...v5.31.3) (2022-11-11)

**Note:** Version bump only for package metascraper

## [5.31.2](https://github.com/microlinkhq/metascraper/compare/v5.31.1...v5.31.2) (2022-11-11)

**Note:** Version bump only for package metascraper

## [5.31.1](https://github.com/microlinkhq/metascraper/compare/v5.31.0...v5.31.1) (2022-09-24)

**Note:** Version bump only for package metascraper

## [5.30.4](https://github.com/microlinkhq/metascraper/compare/v5.30.3...v5.30.4) (2022-09-02)

**Note:** Version bump only for package metascraper

## [5.30.3](https://github.com/microlinkhq/metascraper/compare/v5.30.2...v5.30.3) (2022-08-22)

**Note:** Version bump only for package metascraper

## [5.30.2](https://github.com/microlinkhq/metascraper/compare/v5.30.1...v5.30.2) (2022-08-13)

**Note:** Version bump only for package metascraper

## [5.30.1](https://github.com/microlinkhq/metascraper/compare/v5.30.0...v5.30.1) (2022-08-05)

**Note:** Version bump only for package metascraper

## [5.29.18](https://github.com/microlinkhq/metascraper/compare/v5.29.17...v5.29.18) (2022-07-20)

### Bug Fixes

* **types:** validateUrl is optional ([#571](https://github.com/microlinkhq/metascraper/issues/571)) ([f0156f1](https://github.com/microlinkhq/metascraper/commit/f0156f161b33a012534b58fcd65425e45fd443a8))

## [5.29.17](https://github.com/microlinkhq/metascraper/compare/v5.29.16...v5.29.17) (2022-07-20)

**Note:** Version bump only for package metascraper

## [5.29.15](https://github.com/microlinkhq/metascraper/compare/v5.29.14...v5.29.15) (2022-07-09)

**Note:** Version bump only for package metascraper

## [5.29.14](https://github.com/microlinkhq/metascraper/compare/v5.29.13...v5.29.14) (2022-06-30)

**Note:** Version bump only for package metascraper

## [5.29.13](https://github.com/microlinkhq/metascraper/compare/v5.29.12...v5.29.13) (2022-06-29)

### Bug Fixes

* **helpers:** ensure image is a string ([#560](https://github.com/microlinkhq/metascraper/issues/560)) ([57e6df5](https://github.com/microlinkhq/metascraper/commit/57e6df5588977df2ebc73f37bd6fab4450ff9997))

## [5.29.12](https://github.com/microlinkhq/metascraper/compare/v5.29.11...v5.29.12) (2022-06-27)

**Note:** Version bump only for package metascraper

## [5.29.11](https://github.com/microlinkhq/metascraper/compare/v5.29.10...v5.29.11) (2022-06-21)

**Note:** Version bump only for package metascraper

## [5.29.10](https://github.com/microlinkhq/metascraper/compare/v5.29.9...v5.29.10) (2022-06-18)

**Note:** Version bump only for package metascraper

## [5.29.8](https://github.com/microlinkhq/metascraper/compare/v5.29.7...v5.29.8) (2022-05-29)

**Note:** Version bump only for package metascraper

## [5.29.7](https://github.com/microlinkhq/metascraper/compare/v5.29.6...v5.29.7) (2022-05-29)

**Note:** Version bump only for package metascraper

## [5.29.6](https://github.com/microlinkhq/metascraper/compare/v5.29.5...v5.29.6) (2022-05-24)

**Note:** Version bump only for package metascraper

## [5.29.5](https://github.com/microlinkhq/metascraper/compare/v5.29.4...v5.29.5) (2022-05-23)

**Note:** Version bump only for package metascraper

## [5.29.3](https://github.com/microlinkhq/metascraper/compare/v5.29.2...v5.29.3) (2022-04-11)

**Note:** Version bump only for package metascraper

## [5.29.1](https://github.com/microlinkhq/metascraper/compare/v5.29.0...v5.29.1) (2022-04-08)

**Note:** Version bump only for package metascraper

# [5.29.0](https://github.com/microlinkhq/metascraper/compare/v5.28.9...v5.29.0) (2022-04-03)

### Features

* **helpers:** add JSON-LD [@graph](https://github.com/graph) support ([#527](https://github.com/microlinkhq/metascraper/issues/527)) ([7604210](https://github.com/microlinkhq/metascraper/commit/7604210a33aa131a709c43a7c366bb798bf954f2))

## [5.28.9](https://github.com/microlinkhq/metascraper/compare/v5.28.8...v5.28.9) (2022-04-03)

**Note:** Version bump only for package metascraper

## [5.28.2](https://github.com/microlinkhq/metascraper/compare/v5.28.1...v5.28.2) (2022-03-27)

**Note:** Version bump only for package metascraper

## [5.28.1](https://github.com/microlinkhq/metascraper/compare/v5.28.0...v5.28.1) (2022-03-25)

**Note:** Version bump only for package metascraper

## [5.27.1](https://github.com/microlinkhq/metascraper/compare/v5.27.0...v5.27.1) (2022-03-24)

**Note:** Version bump only for package metascraper

# [5.26.0](https://github.com/microlinkhq/metascraper/compare/v5.25.8...v5.26.0) (2022-03-13)

**Note:** Version bump only for package metascraper

## [5.25.8](https://github.com/microlinkhq/metascraper/compare/v5.25.7...v5.25.8) (2022-02-01)

**Note:** Version bump only for package metascraper

## [5.25.7](https://github.com/microlinkhq/metascraper/compare/v5.25.6...v5.25.7) (2022-01-04)

**Note:** Version bump only for package metascraper

## [5.25.6](https://github.com/microlinkhq/metascraper/compare/v5.25.5...v5.25.6) (2021-12-28)

**Note:** Version bump only for package metascraper

## [5.25.5](https://github.com/microlinkhq/metascraper/compare/v5.25.4...v5.25.5) (2021-12-07)

**Note:** Version bump only for package metascraper

## [5.25.4](https://github.com/microlinkhq/metascraper/compare/v5.25.3...v5.25.4) (2021-12-01)

**Note:** Version bump only for package metascraper

## [5.25.2](https://github.com/microlinkhq/metascraper/compare/v5.25.1...v5.25.2) (2021-11-19)

**Note:** Version bump only for package metascraper

## [5.25.1](https://github.com/microlinkhq/metascraper/compare/v5.25.0...v5.25.1) (2021-11-15)

**Note:** Version bump only for package metascraper

# [5.25.0](https://github.com/microlinkhq/metascraper/compare/v5.24.9...v5.25.0) (2021-10-24)

### Features

* add `metascraper-manifest` package ([#465](https://github.com/microlinkhq/metascraper/issues/465)) ([40a6abb](https://github.com/microlinkhq/metascraper/commit/40a6abb02eb67225ef2daafa1d7cb60f16783210))

## [5.24.9](https://github.com/microlinkhq/metascraper/compare/v5.24.8...v5.24.9) (2021-10-11)

**Note:** Version bump only for package metascraper

## [5.24.8](https://github.com/microlinkhq/metascraper/compare/v5.24.7...v5.24.8) (2021-10-02)

**Note:** Version bump only for package metascraper

## [5.24.7](https://github.com/microlinkhq/metascraper/compare/v5.24.6...v5.24.7) (2021-09-27)

**Note:** Version bump only for package metascraper

## [5.24.6](https://github.com/microlinkhq/metascraper/compare/v5.24.5...v5.24.6) (2021-09-12)

**Note:** Version bump only for package metascraper

## [5.24.2](https://github.com/microlinkhq/metascraper/compare/v5.24.1...v5.24.2) (2021-08-16)

**Note:** Version bump only for package metascraper

## [5.24.1](https://github.com/microlinkhq/metascraper/compare/v5.24.0...v5.24.1) (2021-08-09)

**Note:** Version bump only for package metascraper

# [5.24.0](https://github.com/microlinkhq/metascraper/compare/v5.23.3...v5.24.0) (2021-08-02)

**Note:** Version bump only for package metascraper

## [5.23.3](https://github.com/microlinkhq/metascraper/compare/v5.23.2...v5.23.3) (2021-08-01)

**Note:** Version bump only for package metascraper

## [5.23.2](https://github.com/microlinkhq/metascraper/compare/v5.23.1...v5.23.2) (2021-08-01)

**Note:** Version bump only for package metascraper

## [5.23.1](https://github.com/microlinkhq/metascraper/compare/v5.23.0...v5.23.1) (2021-07-27)

**Note:** Version bump only for package metascraper

# [5.23.0](https://github.com/microlinkhq/metascraper/compare/v5.22.11...v5.23.0) (2021-07-26)

**Note:** Version bump only for package metascraper

## [5.22.11](https://github.com/microlinkhq/metascraper/compare/v5.22.10...v5.22.11) (2021-07-19)

**Note:** Version bump only for package metascraper

## [5.22.10](https://github.com/microlinkhq/metascraper/compare/v5.22.9...v5.22.10) (2021-07-11)

### Bug Fixes

* **favicon-logo:** avoid wide images ([3bfec5d](https://github.com/microlinkhq/metascraper/commit/3bfec5d39b896bfd8c6b1551389304912106b37b))

## [5.22.9](https://github.com/microlinkhq/metascraper/compare/v5.22.8...v5.22.9) (2021-07-11)

**Note:** Version bump only for package metascraper

## [5.22.8](https://github.com/microlinkhq/metascraper/compare/v5.22.7...v5.22.8) (2021-07-10)

**Note:** Version bump only for package metascraper

## [5.22.7](https://github.com/microlinkhq/metascraper/compare/v5.22.6...v5.22.7) (2021-07-08)

**Note:** Version bump only for package metascraper

## [5.22.5](https://github.com/microlinkhq/metascraper/compare/v5.22.4...v5.22.5) (2021-06-29)

**Note:** Version bump only for package metascraper

## [5.22.4](https://github.com/microlinkhq/metascraper/compare/v5.22.3...v5.22.4) (2021-06-27)

**Note:** Version bump only for package metascraper

## [5.22.2](https://github.com/microlinkhq/metascraper/compare/v5.22.1...v5.22.2) (2021-06-23)

**Note:** Version bump only for package metascraper

## [5.22.1](https://github.com/microlinkhq/metascraper/compare/v5.22.0...v5.22.1) (2021-06-09)

**Note:** Version bump only for package metascraper

# [5.22.0](https://github.com/microlinkhq/metascraper/compare/v5.21.10...v5.22.0) (2021-05-31)

**Note:** Version bump only for package metascraper

## [5.21.10](https://github.com/microlinkhq/metascraper/compare/v5.21.9...v5.21.10) (2021-05-24)

**Note:** Version bump only for package metascraper

## [5.21.9](https://github.com/microlinkhq/metascraper/compare/v5.21.8...v5.21.9) (2021-05-21)

### Bug Fixes

* **author:** be sure byline rule is not a date ([#410](https://github.com/microlinkhq/metascraper/issues/410)) ([c8c035d](https://github.com/microlinkhq/metascraper/commit/c8c035d361508551bfe3637ac43bde69ad63371c)), closes [#408](https://github.com/microlinkhq/metascraper/issues/408)

## [5.21.7](https://github.com/microlinkhq/metascraper/compare/v5.21.6...v5.21.7) (2021-04-24)

**Note:** Version bump only for package metascraper

## [5.21.6](https://github.com/microlinkhq/metascraper/compare/v5.21.5...v5.21.6) (2021-04-23)

**Note:** Version bump only for package metascraper

## [5.21.5](https://github.com/microlinkhq/metascraper/compare/v5.21.4...v5.21.5) (2021-04-05)

**Note:** Version bump only for package metascraper

## [5.21.4](https://github.com/microlinkhq/metascraper/compare/v5.21.3...v5.21.4) (2021-03-30)

**Note:** Version bump only for package metascraper

## [5.21.3](https://github.com/microlinkhq/metascraper/compare/v5.21.2...v5.21.3) (2021-03-21)

**Note:** Version bump only for package metascraper

## [5.21.2](https://github.com/microlinkhq/metascraper/compare/v5.21.1...v5.21.2) (2021-03-15)

**Note:** Version bump only for package metascraper

# [5.21.0](https://github.com/microlinkhq/metascraper/compare/v5.20.0...v5.21.0) (2021-03-10)

### Bug Fixes

* property author is not valid ([#384](https://github.com/microlinkhq/metascraper/issues/384)) ([8036930](https://github.com/microlinkhq/metascraper/commit/8036930fd4c202b9b75b2f5e0f4edb7c7cd741d4))

### Features

* add twitter property support ([#385](https://github.com/microlinkhq/metascraper/issues/385)) ([5201ede](https://github.com/microlinkhq/metascraper/commit/5201edecf2f707562d960f9762f389cf7f15cbc5))

# [5.20.0](https://github.com/microlinkhq/metascraper/compare/v5.19.2...v5.20.0) (2021-03-08)

### Features

* add support for meta name & twitter:player video urls ([#379](https://github.com/microlinkhq/metascraper/issues/379)) ([acd8cc7](https://github.com/microlinkhq/metascraper/commit/acd8cc76e8233556f3017c5839172392a018b160))

## [5.18.12](https://github.com/microlinkhq/metascraper/compare/v5.18.11...v5.18.12) (2021-02-22)

**Note:** Version bump only for package metascraper

## [5.18.10](https://github.com/microlinkhq/metascraper/compare/v5.18.9...v5.18.10) (2021-02-22)

**Note:** Version bump only for package metascraper

## [5.18.9](https://github.com/microlinkhq/metascraper/compare/v5.18.8...v5.18.9) (2021-02-21)

**Note:** Version bump only for package metascraper

## [5.18.6](https://github.com/microlinkhq/metascraper/compare/v5.18.5...v5.18.6) (2021-02-18)

**Note:** Version bump only for package metascraper

## [5.18.5](https://github.com/microlinkhq/metascraper/compare/v5.18.4...v5.18.5) (2021-02-17)

**Note:** Version bump only for package metascraper

## [5.18.4](https://github.com/microlinkhq/metascraper/compare/v5.18.3...v5.18.4) (2021-02-16)

**Note:** Version bump only for package metascraper

## [5.18.2](https://github.com/microlinkhq/metascraper/compare/v5.18.1...v5.18.2) (2021-02-10)

**Note:** Version bump only for package metascraper

## [5.18.1](https://github.com/microlinkhq/metascraper/compare/v5.18.0...v5.18.1) (2021-02-07)

**Note:** Version bump only for package metascraper

# [5.18.0](https://github.com/microlinkhq/metascraper/compare/v5.17.0...v5.18.0) (2021-02-06)

**Note:** Version bump only for package metascraper

# [5.17.0](https://github.com/microlinkhq/metascraper/compare/v5.16.16...v5.17.0) (2021-01-30)

### Features

* **audio/video:** add support for ld+json contentUrl property ([#355](https://github.com/microlinkhq/metascraper/issues/355)) ([eb17d3e](https://github.com/microlinkhq/metascraper/commit/eb17d3e391af0aeda9d43bb23d4cfefc0ecfbc59))

## [5.16.16](https://github.com/microlinkhq/metascraper/compare/v5.16.15...v5.16.16) (2021-01-26)

**Note:** Version bump only for package metascraper

## [5.16.15](https://github.com/microlinkhq/metascraper/compare/v5.16.14...v5.16.15) (2021-01-25)

**Note:** Version bump only for package metascraper

## [5.16.14](https://github.com/microlinkhq/metascraper/compare/v5.16.13...v5.16.14) (2021-01-20)

**Note:** Version bump only for package metascraper

## [5.16.13](https://github.com/microlinkhq/metascraper/compare/v5.16.12...v5.16.13) (2021-01-11)

**Note:** Version bump only for package metascraper

## [5.16.12](https://github.com/microlinkhq/metascraper/compare/v5.16.11...v5.16.12) (2021-01-11)

**Note:** Version bump only for package metascraper

## [5.16.11](https://github.com/microlinkhq/metascraper/compare/v5.16.10...v5.16.11) (2021-01-10)

### Bug Fixes

* **iframe:** ensure oembed url is absolute ([#342](https://github.com/microlinkhq/metascraper/issues/342)) ([31d4a50](https://github.com/microlinkhq/metascraper/commit/31d4a50a32f0663c809ac413423701f5b977e844))

## [5.16.9](https://github.com/microlinkhq/metascraper/compare/v5.16.8...v5.16.9) (2021-01-08)

**Note:** Version bump only for package metascraper

## [5.16.8](https://github.com/microlinkhq/metascraper/compare/v5.16.7...v5.16.8) (2021-01-07)

**Note:** Version bump only for package metascraper

## [5.16.7](https://github.com/microlinkhq/metascraper/compare/v5.16.6...v5.16.7) (2021-01-03)

**Note:** Version bump only for package metascraper

## [5.16.6](https://github.com/microlinkhq/metascraper/compare/v5.16.5...v5.16.6) (2020-12-29)

**Note:** Version bump only for package metascraper

## [5.16.5](https://github.com/microlinkhq/metascraper/compare/v5.16.4...v5.16.5) (2020-12-29)

**Note:** Version bump only for package metascraper

# [5.16.0](https://github.com/microlinkhq/metascraper/compare/v5.15.4...v5.16.0) (2020-12-22)

**Note:** Version bump only for package metascraper

## [5.15.4](https://github.com/microlinkhq/metascraper/compare/v5.15.3...v5.15.4) (2020-12-17)

**Note:** Version bump only for package metascraper

# [5.15.0](https://github.com/microlinkhq/metascraper/compare/v5.14.27...v5.15.0) (2020-12-03)

### Bug Fixes

* memoize resolver function ([#326](https://github.com/microlinkhq/metascraper/issues/326)) ([b0ea8b8](https://github.com/microlinkhq/metascraper/commit/b0ea8b80aa4c6dbabc1ad91776911ac21ebe94c7))

## [5.14.26](https://github.com/microlinkhq/metascraper/compare/v5.14.25...v5.14.26) (2020-11-29)

**Note:** Version bump only for package metascraper

## [5.14.22](https://github.com/microlinkhq/metascraper/compare/v5.14.21...v5.14.22) (2020-11-10)

**Note:** Version bump only for package metascraper

## [5.14.20](https://github.com/microlinkhq/metascraper/compare/v5.14.19...v5.14.20) (2020-11-01)

**Note:** Version bump only for package metascraper

## [5.14.18](https://github.com/microlinkhq/metascraper/compare/v5.14.17...v5.14.18) (2020-10-21)

**Note:** Version bump only for package metascraper

## [5.14.17](https://github.com/microlinkhq/metascraper/compare/v5.14.16...v5.14.17) (2020-10-14)

**Note:** Version bump only for package metascraper

## [5.14.16](https://github.com/microlinkhq/metascraper/compare/v5.14.15...v5.14.16) (2020-10-13)

**Note:** Version bump only for package metascraper

## [5.14.15](https://github.com/microlinkhq/metascraper/compare/v5.14.14...v5.14.15) (2020-10-12)

**Note:** Version bump only for package metascraper

## [5.14.14](https://github.com/microlinkhq/metascraper/compare/v5.14.13...v5.14.14) (2020-09-29)

**Note:** Version bump only for package metascraper

## [5.14.12](https://github.com/microlinkhq/metascraper/compare/v5.14.11...v5.14.12) (2020-09-18)

**Note:** Version bump only for package metascraper

## [5.14.8](https://github.com/microlinkhq/metascraper/compare/v5.14.7...v5.14.8) (2020-09-01)

**Note:** Version bump only for package metascraper

## [5.14.7](https://github.com/microlinkhq/metascraper/compare/v5.14.6...v5.14.7) (2020-08-31)

**Note:** Version bump only for package metascraper

## [5.14.5](https://github.com/microlinkhq/metascraper/compare/v5.14.4...v5.14.5) (2020-08-25)

**Note:** Version bump only for package metascraper

## [5.14.4](https://github.com/microlinkhq/metascraper/compare/v5.14.3...v5.14.4) (2020-08-20)

**Note:** Version bump only for package metascraper

## [5.14.3](https://github.com/microlinkhq/metascraper/compare/v5.14.2...v5.14.3) (2020-08-18)

**Note:** Version bump only for package metascraper

## [5.14.2](https://github.com/microlinkhq/metascraper/compare/v5.14.1...v5.14.2) (2020-08-10)

**Note:** Version bump only for package metascraper

## [5.13.2](https://github.com/microlinkhq/metascraper/compare/v5.13.1...v5.13.2) (2020-08-03)

**Note:** Version bump only for package metascraper

## [5.13.1](https://github.com/microlinkhq/metascraper/compare/v5.13.0...v5.13.1) (2020-07-28)

**Note:** Version bump only for package metascraper

## [5.12.19](https://github.com/microlinkhq/metascraper/compare/v5.12.18...v5.12.19) (2020-07-20)

**Note:** Version bump only for package metascraper

## [5.12.17](https://github.com/microlinkhq/metascraper/compare/v5.12.16...v5.12.17) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.16](https://github.com/microlinkhq/metascraper/compare/v5.12.15...v5.12.16) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.15](https://github.com/microlinkhq/metascraper/compare/v5.12.14...v5.12.15) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.14](https://github.com/microlinkhq/metascraper/compare/v5.12.13...v5.12.14) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.6](https://github.com/microlinkhq/metascraper/compare/v5.12.5...v5.12.6) (2020-06-15)

**Note:** Version bump only for package metascraper

## [5.11.21](https://github.com/microlinkhq/metascraper/compare/v5.11.20...v5.11.21) (2020-06-06)

**Note:** Version bump only for package metascraper

## [5.11.20](https://github.com/microlinkhq/metascraper/compare/v5.11.19...v5.11.20) (2020-06-06)

**Note:** Version bump only for package metascraper

## [5.11.18](https://github.com/microlinkhq/metascraper/compare/v5.11.17...v5.11.18) (2020-05-31)

**Note:** Version bump only for package metascraper

## [5.11.16](https://github.com/microlinkhq/metascraper/compare/v5.11.15...v5.11.16) (2020-05-30)

**Note:** Version bump only for package metascraper

## [5.11.14](https://github.com/microlinkhq/metascraper/compare/v5.11.13...v5.11.14) (2020-05-24)

**Note:** Version bump only for package metascraper

## [5.11.10](https://github.com/microlinkhq/metascraper/compare/v5.11.9...v5.11.10) (2020-04-27)

**Note:** Version bump only for package metascraper

## [5.11.9](https://github.com/microlinkhq/metascraper/compare/v5.11.8...v5.11.9) (2020-04-14)

**Note:** Version bump only for package metascraper

## [5.11.8](https://github.com/microlinkhq/metascraper/compare/v5.11.7...v5.11.8) (2020-04-04)

**Note:** Version bump only for package metascraper

## [5.11.6](https://github.com/microlinkhq/metascraper/compare/v5.11.5...v5.11.6) (2020-03-05)

**Note:** Version bump only for package metascraper

## [5.11.4](https://github.com/microlinkhq/metascraper/compare/v5.11.3...v5.11.4) (2020-02-21)

**Note:** Version bump only for package metascraper

## [5.11.2](https://github.com/microlinkhq/metascraper/compare/v5.11.1...v5.11.2) (2020-02-17)

**Note:** Version bump only for package metascraper

## [5.11.1](https://github.com/microlinkhq/metascraper/compare/v5.11.0...v5.11.1) (2020-02-13)

**Note:** Version bump only for package metascraper

# [5.11.0](https://github.com/microlinkhq/metascraper/compare/v5.10.7...v5.11.0) (2020-02-02)

**Note:** Version bump only for package metascraper

## [5.10.7](https://github.com/microlinkhq/metascraper/compare/v5.10.6...v5.10.7) (2020-02-01)

**Note:** Version bump only for package metascraper

## [5.10.6](https://github.com/microlinkhq/metascraper/compare/v5.10.5...v5.10.6) (2020-01-22)

**Note:** Version bump only for package metascraper

## [5.10.5](https://github.com/microlinkhq/metascraper/compare/v5.10.4...v5.10.5) (2020-01-18)

**Note:** Version bump only for package metascraper

## [5.10.3](https://github.com/microlinkhq/metascraper/compare/v5.10.2...v5.10.3) (2020-01-15)

**Note:** Version bump only for package metascraper

## [5.10.2](https://github.com/microlinkhq/metascraper/compare/v5.10.1...v5.10.2) (2020-01-14)

**Note:** Version bump only for package metascraper

## [5.9.5](https://github.com/microlinkhq/metascraper/compare/v5.9.4...v5.9.5) (2020-01-07)

**Note:** Version bump only for package metascraper

## [5.9.4](https://github.com/microlinkhq/metascraper/compare/v5.9.3...v5.9.4) (2020-01-03)

**Note:** Version bump only for package metascraper

# [5.9.0](https://github.com/microlinkhq/metascraper/compare/v5.8.15...v5.9.0) (2019-12-30)

### Features

* remove xss ([#252](https://github.com/microlinkhq/metascraper/issues/252)) ([87670c1](https://github.com/microlinkhq/metascraper/commit/87670c1e9fe0a91aef86af920b23cf6a98cdf5d5)), closes [#251](https://github.com/microlinkhq/metascraper/issues/251)

## [5.8.13](https://github.com/microlinkhq/metascraper/compare/v5.8.12...v5.8.13) (2019-12-21)

**Note:** Version bump only for package metascraper

## [5.8.12](https://github.com/microlinkhq/metascraper/compare/v5.8.11...v5.8.12) (2019-12-17)

**Note:** Version bump only for package metascraper

## [5.8.10](https://github.com/microlinkhq/metascraper/compare/v5.8.9...v5.8.10) (2019-12-13)

### Bug Fixes

* **metascrapper-date:** chrono as default date parser fix [#241](https://github.com/microlinkhq/metascraper/issues/241) ([#244](https://github.com/microlinkhq/metascraper/issues/244)) ([87e40fe](https://github.com/microlinkhq/metascraper/commit/87e40fe65e0c01039793e0ffa359cd07e4315d89))

## [5.8.9](https://github.com/microlinkhq/metascraper/compare/v5.8.8...v5.8.9) (2019-11-19)

**Note:** Version bump only for package metascraper

## [5.8.8](https://github.com/microlinkhq/metascraper/compare/v5.8.7...v5.8.8) (2019-11-13)

### Bug Fixes

* ensure inline rules merged are collections ([#237](https://github.com/microlinkhq/metascraper/issues/237)) ([7327236](https://github.com/microlinkhq/metascraper/commit/7327236cd45643e46b767ae523d97f8a0e9c7814))

## [5.8.7](https://github.com/microlinkhq/metascraper/compare/v5.8.6...v5.8.7) (2019-11-12)

**Note:** Version bump only for package metascraper

## [5.8.6](https://github.com/microlinkhq/metascraper/compare/v5.8.5...v5.8.6) (2019-11-11)

**Note:** Version bump only for package metascraper

## [5.8.5](https://github.com/microlinkhq/metascraper/compare/v5.8.4...v5.8.5) (2019-11-11)

**Note:** Version bump only for package metascraper

## [5.8.1](https://github.com/microlinkhq/metascraper/compare/v5.8.0...v5.8.1) (2019-11-09)

### Bug Fixes

* ensure innerRules is a collection ([#234](https://github.com/microlinkhq/metascraper/issues/234)) ([04fe20d](https://github.com/microlinkhq/metascraper/commit/04fe20dd9db5686d778ad614f69f545728368dbb))

# [5.8.0](https://github.com/microlinkhq/metascraper/compare/v5.7.21...v5.8.0) (2019-11-08)

**Note:** Version bump only for package metascraper

## [5.7.21](https://github.com/microlinkhq/metascraper/compare/v5.7.20...v5.7.21) (2019-11-08)

**Note:** Version bump only for package metascraper

## [5.7.19](https://github.com/microlinkhq/metascraper/compare/v5.7.18...v5.7.19) (2019-11-07)

### Bug Fixes

* compose absolute url properly ([17b55ca](https://github.com/microlinkhq/metascraper/commit/17b55cabf06f95f1aef9bce305cafba623b811e8))
* remove only ([a81002c](https://github.com/microlinkhq/metascraper/commit/a81002cd76748bf6603c75318e2616b856557d56))

## [5.7.17](https://github.com/microlinkhq/metascraper/compare/v5.7.16...v5.7.17) (2019-10-29)

**Note:** Version bump only for package metascraper

## [5.7.14](https://github.com/microlinkhq/metascraper/compare/v5.7.13...v5.7.14) (2019-10-24)

**Note:** Version bump only for package metascraper

## [5.7.6](https://github.com/microlinkhq/metascraper/compare/v5.7.5...v5.7.6) (2019-09-29)

**Note:** Version bump only for package metascraper

## [5.7.5](https://github.com/microlinkhq/metascraper/compare/v5.7.4...v5.7.5) (2019-09-23)

**Note:** Version bump only for package metascraper

## [5.7.4](https://github.com/microlinkhq/metascraper/compare/v5.7.3...v5.7.4) (2019-09-13)

**Note:** Version bump only for package metascraper

# [5.7.0](https://github.com/microlinkhq/metascraper/compare/v5.6.8...v5.7.0) (2019-09-12)

### Features

* fixes [#207](https://github.com/microlinkhq/metascraper/issues/207): parse multiple json-ld blocks ([#208](https://github.com/microlinkhq/metascraper/issues/208)) ([0c8ee94](https://github.com/microlinkhq/metascraper/commit/0c8ee94))

## [5.6.6](https://github.com/microlinkhq/metascraper/compare/v5.6.5...v5.6.6) (2019-08-22)

**Note:** Version bump only for package metascraper

## [5.6.5](https://github.com/microlinkhq/metascraper/compare/v5.6.4...v5.6.5) (2019-08-01)

**Note:** Version bump only for package metascraper

## [5.6.4](https://github.com/microlinkhq/metascraper/compare/v5.6.3...v5.6.4) (2019-08-01)

**Note:** Version bump only for package metascraper

## [5.6.3](https://github.com/microlinkhq/metascraper/compare/v5.6.2...v5.6.3) (2019-07-20)

**Note:** Version bump only for package metascraper

## [5.6.2](https://github.com/microlinkhq/metascraper/compare/v5.6.1...v5.6.2) (2019-07-12)

**Note:** Version bump only for package metascraper

## [5.6.1](https://github.com/microlinkhq/metascraper/compare/v5.6.0...v5.6.1) (2019-07-10)

### Bug Fixes

* value detection ([#190](https://github.com/microlinkhq/metascraper/issues/190)) ([db84e16](https://github.com/microlinkhq/metascraper/commit/db84e16))

# [5.6.0](https://github.com/microlinkhq/metascraper/compare/v5.5.4...v5.6.0) (2019-07-10)

### Features

* add test function to rules bundle ([#189](https://github.com/microlinkhq/metascraper/issues/189)) ([7c209e9](https://github.com/microlinkhq/metascraper/commit/7c209e9)), closes [#184](https://github.com/microlinkhq/metascraper/issues/184)

## [5.5.4](https://github.com/microlinkhq/metascraper/compare/v5.5.3...v5.5.4) (2019-07-04)

**Note:** Version bump only for package metascraper

## [5.5.3](https://github.com/microlinkhq/metascraper/compare/v5.5.2...v5.5.3) (2019-06-29)

**Note:** Version bump only for package metascraper

## [5.5.2](https://github.com/microlinkhq/metascraper/compare/v5.5.1...v5.5.2) (2019-06-20)

**Note:** Version bump only for package metascraper

# [5.5.0](https://github.com/microlinkhq/metascraper/compare/v5.4.7...v5.5.0) (2019-06-20)

**Note:** Version bump only for package metascraper

## [5.4.7](https://github.com/microlinkhq/metascraper/compare/v5.4.6...v5.4.7) (2019-06-20)

**Note:** Version bump only for package metascraper

## [5.4.6](https://github.com/microlinkhq/metascraper/compare/v5.4.5...v5.4.6) (2019-06-19)

**Note:** Version bump only for package metascraper

## [5.4.5](https://github.com/microlinkhq/metascraper/compare/v5.4.4...v5.4.5) (2019-06-19)

**Note:** Version bump only for package metascraper

## [5.4.3](https://github.com/microlinkhq/metascraper/compare/v5.4.2...v5.4.3) (2019-06-12)

**Note:** Version bump only for package metascraper

## [5.4.2](https://github.com/microlinkhq/metascraper/compare/v5.4.1...v5.4.2) (2019-06-05)

**Note:** Version bump only for package metascraper

## [5.4.1](https://github.com/microlinkhq/metascraper/compare/v5.4.0...v5.4.1) (2019-06-05)

**Note:** Version bump only for package metascraper

## [5.3.4](https://github.com/microlinkhq/metascraper/compare/v5.3.3...v5.3.4) (2019-05-30)

**Note:** Version bump only for package metascraper

## [5.2.4](https://github.com/microlinkhq/metascraper/compare/v5.2.3...v5.2.4) (2019-05-07)

### Bug Fixes

* gif as image format ([#171](https://github.com/microlinkhq/metascraper/issues/171)) ([1fbdae2](https://github.com/microlinkhq/metascraper/commit/1fbdae2))

## [5.2.2](https://github.com/microlinkhq/metascraper/compare/v5.2.1...v5.2.2) (2019-05-05)

### Bug Fixes

* resolve collection of objects ([d2b2b45](https://github.com/microlinkhq/metascraper/commit/d2b2b45))

## [5.2.1](https://github.com/microlinkhq/metascraper/compare/v5.2.0...v5.2.1) (2019-05-05)

### Bug Fixes

* ensure to escape values in a collection ([e65ffec](https://github.com/microlinkhq/metascraper/commit/e65ffec))

## [5.1.1](https://github.com/microlinkhq/metascraper/compare/v5.1.0...v5.1.1) (2019-04-04)

**Note:** Version bump only for package metascraper

# [5.1.0](https://github.com/microlinkhq/metascraper/compare/v5.0.2...v5.1.0) (2019-04-03)

### Features

* add inline rules at the end ([#163](https://github.com/microlinkhq/metascraper/issues/163)) ([936749a](https://github.com/microlinkhq/metascraper/commit/936749a))

## [5.0.2](https://github.com/microlinkhq/metascraper/compare/v5.0.1...v5.0.2) (2019-03-31)

**Note:** Version bump only for package metascraper

# [5.0.0](https://github.com/microlinkhq/metascraper/compare/v4.10.3...v5.0.0) (2019-03-17)

### Features

* reduce rules on parallel ([#157](https://github.com/microlinkhq/metascraper/issues/157)) ([bce6eb5](https://github.com/microlinkhq/metascraper/commit/bce6eb5))

### BREAKING CHANGES

* 'meta' can't be passed as shared resource

* build: deprecated lang-detector

## [4.10.3](https://github.com/microlinkhq/metascraper/compare/v4.10.2...v4.10.3) (2019-03-17)

**Note:** Version bump only for package metascraper

## [4.10.2](https://github.com/microlinkhq/metascraper/compare/v4.10.1...v4.10.2) (2019-03-16)

### Bug Fixes

* add author size limitation ([#154](https://github.com/microlinkhq/metascraper/issues/154)) ([c1df0d3](https://github.com/microlinkhq/metascraper/commit/c1df0d3))

## [4.10.1](https://github.com/microlinkhq/metascraper/compare/v4.10.0...v4.10.1) (2019-01-25)

**Note:** Version bump only for package metascraper

## [4.8.5](https://github.com/microlinkhq/metascraper/compare/v4.8.4...v4.8.5) (2018-12-25)

**Note:** Version bump only for package metascraper

## [4.8.4](https://github.com/microlinkhq/metascraper/compare/v4.8.3...v4.8.4) (2018-12-16)

### Bug Fixes

* avoid use generic publisher ([#141](https://github.com/microlinkhq/metascraper/issues/141)) ([c13f833](https://github.com/microlinkhq/metascraper/commit/c13f833))

## [4.8.3](https://github.com/microlinkhq/metascraper/compare/v4.8.2...v4.8.3) (2018-12-15)

**Note:** Version bump only for package metascraper

## [4.5.5](https://github.com/microlinkhq/metascraper/compare/v4.5.5-alpha.0...v4.5.5) (2018-10-21)

**Note:** Version bump only for package metascraper
