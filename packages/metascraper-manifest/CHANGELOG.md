# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.15](https://github.com/microlinkhq/metascraper/compare/v7.0.14...v7.0.15) (2026-12-31)

**Note:** Version bump only for package metascraper-manifest

## [7.0.14](https://github.com/microlinkhq/metascraper/compare/v7.0.13...v7.0.14) (2026-12-31)

**Note:** Version bump only for package metascraper-manifest

## [7.0.13](https://github.com/microlinkhq/metascraper/compare/v7.0.12...v7.0.13) (2026-12-30)

### Bug Fixes

* refuse private addresses in the requests a page can name ([#999](https://github.com/microlinkhq/metascraper/issues/999)) ([490b690](https://github.com/microlinkhq/metascraper/commit/490b6907c59991f7015d445c72a8af4bc6379f43))

## [7.0.12](https://github.com/microlinkhq/metascraper/compare/v7.0.11...v7.0.12) (2026-12-30)

### Bug Fixes

* ask a broken icon or manifest host once every five minutes ([#998](https://github.com/microlinkhq/metascraper/issues/998)) ([24d7324](https://github.com/microlinkhq/metascraper/commit/24d73240a62b405511d0b7c010581f04c413c6a1))

## [7.0.11](https://github.com/microlinkhq/metascraper/compare/v7.0.10...v7.0.11) (2026-12-30)

### Bug Fixes

* do not cache a failed icon or manifest download as an absence ([#996](https://github.com/microlinkhq/metascraper/issues/996)) ([ab1df85](https://github.com/microlinkhq/metascraper/commit/ab1df85d64a9fb01be38a55776214f281a6b8435))

## [7.0.10](https://github.com/microlinkhq/metascraper/compare/v7.0.9...v7.0.10) (2026-12-30)

**Note:** Version bump only for package metascraper-manifest

## [7.0.9](https://github.com/microlinkhq/metascraper/compare/v7.0.8...v7.0.9) (2026-12-28)

**Note:** Version bump only for package metascraper-manifest

## [7.0.8](https://github.com/microlinkhq/metascraper/compare/v7.0.7...v7.0.8) (2026-12-28)

**Note:** Version bump only for package metascraper-manifest

## [7.0.7](https://github.com/microlinkhq/metascraper/compare/v7.0.6...v7.0.7) (2026-12-28)

**Note:** Version bump only for package metascraper-manifest

## [7.0.6](https://github.com/microlinkhq/metascraper/compare/v7.0.5...v7.0.6) (2026-12-28)

**Note:** Version bump only for package metascraper-manifest

## [7.0.5](https://github.com/microlinkhq/metascraper/compare/v7.0.4...v7.0.5) (2026-12-28)

**Note:** Version bump only for package metascraper-manifest

## [7.0.4](https://github.com/microlinkhq/metascraper/compare/v7.0.3...v7.0.4) (2026-12-27)

**Note:** Version bump only for package metascraper-manifest

## [7.0.3](https://github.com/microlinkhq/metascraper/compare/v7.0.2...v7.0.3) (2026-12-27)

**Note:** Version bump only for package metascraper-manifest

## [7.0.2](https://github.com/microlinkhq/metascraper/compare/v7.0.1...v7.0.2) (2026-12-27)

**Note:** Version bump only for package metascraper-manifest

## [7.0.1](https://github.com/microlinkhq/metascraper/compare/v7.0.0...v7.0.1) (2026-12-26)

**Note:** Version bump only for package metascraper-manifest

# [7.0.0](https://github.com/microlinkhq/metascraper/compare/v6.0.12...v7.0.0) (2026-12-25)

* feat!: move to got 16 (#985) ([91b5dfc](https://github.com/microlinkhq/metascraper/commit/91b5dfc2ab012fd7be2eebf03c4b16a596dd751c)), references [#985](https://github.com/microlinkhq/metascraper/issues/985)

### BREAKING CHANGES

* `gotOpts` follows got 16. `lookup` is now `dnsLookup`, `timeout` and `retry` are objects where the package calls got itself, and the packages need Node.js 22.12 or later. `metascraper-logo-bimi` declares Node.js 24.

## [6.0.12](https://github.com/microlinkhq/metascraper/compare/v6.0.11...v6.0.12) (2026-12-23)

### Bug Fixes

* **logo-favicon,manifest:** rank icons with several sizes by the biggest one ([#981](https://github.com/microlinkhq/metascraper/issues/981)) ([e0855b3](https://github.com/microlinkhq/metascraper/commit/e0855b3eef67c7cddf074671782ad359d1fc050c))

## [6.0.11](https://github.com/microlinkhq/metascraper/compare/v6.0.10...v6.0.11) (2026-12-22)

**Note:** Version bump only for package metascraper-manifest

## [6.0.10](https://github.com/microlinkhq/metascraper/compare/v6.0.9...v6.0.10) (2026-12-22)

**Note:** Version bump only for package metascraper-manifest

## [6.0.9](https://github.com/microlinkhq/metascraper/compare/v6.0.8...v6.0.9) (2026-12-19)

**Note:** Version bump only for package metascraper-manifest

## [6.0.8](https://github.com/microlinkhq/metascraper/compare/v6.0.7...v6.0.8) (2026-12-12)

### Bug Fixes

* **types:** declare every package the published index.d.ts files import ([#974](https://github.com/microlinkhq/metascraper/issues/974)) ([11ce63c](https://github.com/microlinkhq/metascraper/commit/11ce63c8fbbebb665e22e0e52d1661e7f9063375)), closes [#969](https://github.com/microlinkhq/metascraper/issues/969)

## [6.0.7](https://github.com/microlinkhq/metascraper/compare/v6.0.6...v6.0.7) (2026-12-12)

**Note:** Version bump only for package metascraper-manifest

## [6.0.6](https://github.com/microlinkhq/metascraper/compare/v6.0.5...v6.0.6) (2026-12-12)

**Note:** Version bump only for package metascraper-manifest

## [6.0.4](https://github.com/microlinkhq/metascraper/compare/v6.0.3...v6.0.4) (2026-12-10)

**Note:** Version bump only for package metascraper-manifest

## [6.0.1](https://github.com/microlinkhq/metascraper/compare/v6.0.0...v6.0.1) (2026-12-10)

**Note:** Version bump only for package metascraper-manifest

# [6.0.0](https://github.com/microlinkhq/metascraper/compare/v5.61.1...v6.0.0) (2026-12-10)

**Note:** Version bump only for package metascraper-manifest

## [5.61.1](https://github.com/microlinkhq/metascraper/compare/v5.61.0...v5.61.1) (2026-12-10)

**Note:** Version bump only for package metascraper-manifest

# [5.61.0](https://github.com/microlinkhq/metascraper/compare/v5.60.13...v5.61.0) (2026-12-10)

**Note:** Version bump only for package metascraper-manifest

## [5.60.7](https://github.com/microlinkhq/metascraper/compare/v5.60.6...v5.60.7) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.60.4](https://github.com/microlinkhq/metascraper/compare/v5.60.3...v5.60.4) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.60.3](https://github.com/microlinkhq/metascraper/compare/v5.60.2...v5.60.3) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.60.2](https://github.com/microlinkhq/metascraper/compare/v5.60.1...v5.60.2) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.60.1](https://github.com/microlinkhq/metascraper/compare/v5.60.0...v5.60.1) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.59.8](https://github.com/microlinkhq/metascraper/compare/v5.59.7...v5.59.8) (2026-12-09)

### Bug Fixes

* **manifest:** resolve icon src against the manifest url ([#920](https://github.com/microlinkhq/metascraper/issues/920)) ([2726702](https://github.com/microlinkhq/metascraper/commit/27267022c3e536f5231e0bb5836288a9992cd4f3))

## [5.59.7](https://github.com/microlinkhq/metascraper/compare/v5.59.6...v5.59.7) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.59.6](https://github.com/microlinkhq/metascraper/compare/v5.59.5...v5.59.6) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.59.5](https://github.com/microlinkhq/metascraper/compare/v5.59.4...v5.59.5) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.59.4](https://github.com/microlinkhq/metascraper/compare/v5.59.3...v5.59.4) (2026-12-09)

**Note:** Version bump only for package metascraper-manifest

## [5.59.3](https://github.com/microlinkhq/metascraper/compare/v5.59.2...v5.59.3) (2026-12-06)

**Note:** Version bump only for package metascraper-manifest

## [5.58.13](https://github.com/microlinkhq/metascraper/compare/v5.58.12...v5.58.13) (2026-12-05)

**Note:** Version bump only for package metascraper-manifest

## [5.58.12](https://github.com/microlinkhq/metascraper/compare/v5.58.11...v5.58.12) (2026-12-03)

**Note:** Version bump only for package metascraper-manifest

## [5.58.11](https://github.com/microlinkhq/metascraper/compare/v5.58.10...v5.58.11) (2026-11-30)

**Note:** Version bump only for package metascraper-manifest

## [5.58.10](https://github.com/microlinkhq/metascraper/compare/v5.58.9...v5.58.10) (2026-11-26)

**Note:** Version bump only for package metascraper-manifest

## [5.58.7](https://github.com/microlinkhq/metascraper/compare/v5.58.6...v5.58.7) (2026-11-15)

**Note:** Version bump only for package metascraper-manifest

## [5.58.4](https://github.com/microlinkhq/metascraper/compare/v5.58.3...v5.58.4) (2026-10-09)

**Note:** Version bump only for package metascraper-manifest

## [5.58.1](https://github.com/microlinkhq/metascraper/compare/v5.58.0...v5.58.1) (2026-09-17)

### Bug Fixes

* use @kikobeats/got to support Node.js 24.20 ([#881](https://github.com/microlinkhq/metascraper/issues/881)) ([41a626b](https://github.com/microlinkhq/metascraper/commit/41a626b911a7e5297e6b0854c109a54ec8e765d7)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

## [5.56.2](https://github.com/microlinkhq/metascraper/compare/v5.56.1...v5.56.2) (2026-08-17)

**Note:** Version bump only for package metascraper-manifest

## [5.55.2](https://github.com/microlinkhq/metascraper/compare/v5.55.1...v5.55.2) (2026-08-13)

**Note:** Version bump only for package metascraper-manifest

# [5.55.0](https://github.com/microlinkhq/metascraper/compare/v5.54.1...v5.55.0) (2026-08-09)

**Note:** Version bump only for package metascraper-manifest

## [5.54.1](https://github.com/microlinkhq/metascraper/compare/v5.54.0...v5.54.1) (2026-08-07)

**Note:** Version bump only for package metascraper-manifest

# [5.54.0](https://github.com/microlinkhq/metascraper/compare/v5.53.1...v5.54.0) (2026-08-07)

**Note:** Version bump only for package metascraper-manifest

# [5.53.0](https://github.com/microlinkhq/metascraper/compare/v5.52.1...v5.53.0) (2026-07-30)

**Note:** Version bump only for package metascraper-manifest

# [5.52.0](https://github.com/microlinkhq/metascraper/compare/v5.51.2...v5.52.0) (2026-07-29)

**Note:** Version bump only for package metascraper-manifest

## [5.51.1](https://github.com/microlinkhq/metascraper/compare/v5.51.0...v5.51.1) (2026-06-19)

**Note:** Version bump only for package metascraper-manifest

## [5.50.6](https://github.com/microlinkhq/metascraper/compare/v5.50.5...v5.50.6) (2026-06-09)

**Note:** Version bump only for package metascraper-manifest

## [5.50.5](https://github.com/microlinkhq/metascraper/compare/v5.50.4...v5.50.5) (2026-06-09)

**Note:** Version bump only for package metascraper-manifest

## [5.50.3](https://github.com/microlinkhq/metascraper/compare/v5.50.2...v5.50.3) (2026-05-11)

**Note:** Version bump only for package metascraper-manifest

## [5.50.1](https://github.com/microlinkhq/metascraper/compare/v5.50.0...v5.50.1) (2026-04-14)

**Note:** Version bump only for package metascraper-manifest

# [5.50.0](https://github.com/microlinkhq/metascraper/compare/v5.49.25...v5.50.0) (2026-03-20)

**Note:** Version bump only for package metascraper-manifest

## [5.49.25](https://github.com/microlinkhq/metascraper/compare/v5.49.24...v5.49.25) (2026-03-07)

### Bug Fixes

* **manifest:** fallback publisher to name when short_name missing ([#803](https://github.com/microlinkhq/metascraper/issues/803)) ([0fc8043](https://github.com/microlinkhq/metascraper/commit/0fc8043050a12d0acf0478e80833a3d1942ef0c7))
* regression ([#813](https://github.com/microlinkhq/metascraper/issues/813)) ([64aa483](https://github.com/microlinkhq/metascraper/commit/64aa483a9b4b076b907f292d926f74c3c8bab7eb))

### Performance Improvements

* **logo-favicon:** reduce favicon candidate allocations ([#814](https://github.com/microlinkhq/metascraper/issues/814)) ([d2f4291](https://github.com/microlinkhq/metascraper/commit/d2f429164af7f2d32c6c63ca21e940d13584eb2b))

## [5.49.24](https://github.com/microlinkhq/metascraper/compare/v5.49.23...v5.49.24) (2026-02-17)

**Note:** Version bump only for package metascraper-manifest

## [5.49.23](https://github.com/microlinkhq/metascraper/compare/v5.49.22...v5.49.23) (2026-02-17)

**Note:** Version bump only for package metascraper-manifest

## [5.49.21](https://github.com/microlinkhq/metascraper/compare/v5.49.20...v5.49.21) (2026-01-27)

**Note:** Version bump only for package metascraper-manifest

## [5.49.19](https://github.com/microlinkhq/metascraper/compare/v5.49.18...v5.49.19) (2026-01-24)

**Note:** Version bump only for package metascraper-manifest

## [5.49.17](https://github.com/microlinkhq/metascraper/compare/v5.49.16...v5.49.17) (2026-01-22)

**Note:** Version bump only for package metascraper-manifest

## [5.49.16](https://github.com/microlinkhq/metascraper/compare/v5.49.15...v5.49.16) (2026-01-22)

**Note:** Version bump only for package metascraper-manifest

## [5.49.15](https://github.com/microlinkhq/metascraper/compare/v5.49.14...v5.49.15) (2025-12-30)

**Note:** Version bump only for package metascraper-manifest

## [5.49.12](https://github.com/microlinkhq/metascraper/compare/v5.49.11...v5.49.12) (2025-12-30)

**Note:** Version bump only for package metascraper-manifest

## [5.49.7](https://github.com/microlinkhq/metascraper/compare/v5.49.6...v5.49.7) (2025-12-03)

**Note:** Version bump only for package metascraper-manifest

## [5.49.5](https://github.com/microlinkhq/metascraper/compare/v5.49.4...v5.49.5) (2025-10-19)

**Note:** Version bump only for package metascraper-manifest

## [5.49.2](https://github.com/microlinkhq/metascraper/compare/v5.49.1...v5.49.2) (2025-09-06)

**Note:** Version bump only for package metascraper-manifest

## [5.49.1](https://github.com/microlinkhq/metascraper/compare/v5.49.0...v5.49.1) (2025-06-28)

**Note:** Version bump only for package metascraper-manifest

## [5.47.2](https://github.com/microlinkhq/metascraper/compare/v5.47.1...v5.47.2) (2025-06-23)

**Note:** Version bump only for package metascraper-manifest

## [5.47.1](https://github.com/microlinkhq/metascraper/compare/v5.47.0...v5.47.1) (2025-06-06)

**Note:** Version bump only for package metascraper-manifest

## [5.46.18](https://github.com/microlinkhq/metascraper/compare/v5.46.17...v5.46.18) (2025-05-25)

**Note:** Version bump only for package metascraper-manifest

## [5.46.17](https://github.com/microlinkhq/metascraper/compare/v5.46.16...v5.46.17) (2025-05-24)

**Note:** Version bump only for package metascraper-manifest

## [5.46.15](https://github.com/microlinkhq/metascraper/compare/v5.46.14...v5.46.15) (2025-05-11)

**Note:** Version bump only for package metascraper-manifest

## [5.46.14](https://github.com/microlinkhq/metascraper/compare/v5.46.13...v5.46.14) (2025-05-11)

**Note:** Version bump only for package metascraper-manifest

## [5.46.11](https://github.com/microlinkhq/metascraper/compare/v5.46.10...v5.46.11) (2025-04-04)

**Note:** Version bump only for package metascraper-manifest

## [5.46.10](https://github.com/microlinkhq/metascraper/compare/v5.46.9...v5.46.10) (2025-04-03)

**Note:** Version bump only for package metascraper-manifest

## [5.46.5](https://github.com/microlinkhq/metascraper/compare/v5.46.4...v5.46.5) (2025-01-19)

**Note:** Version bump only for package metascraper-manifest

## [5.46.4](https://github.com/microlinkhq/metascraper/compare/v5.46.3...v5.46.4) (2025-01-19)

**Note:** Version bump only for package metascraper-manifest

## [5.46.1](https://github.com/microlinkhq/metascraper/compare/v5.46.0...v5.46.1) (2025-01-13)

**Note:** Version bump only for package metascraper-manifest

# [5.46.0-beta.0](https://github.com/microlinkhq/metascraper/compare/v5.45.29...v5.46.0-beta.0) (2025-01-10)

**Note:** Version bump only for package metascraper-manifest

## [5.45.28](https://github.com/microlinkhq/metascraper/compare/v5.45.27...v5.45.28) (2025-01-01)

**Note:** Version bump only for package metascraper-manifest

## [5.45.25](https://github.com/microlinkhq/metascraper/compare/v5.45.24...v5.45.25) (2024-10-18)

**Note:** Version bump only for package metascraper-manifest

## [5.45.22](https://github.com/microlinkhq/metascraper/compare/v5.45.21...v5.45.22) (2024-07-25)

**Note:** Version bump only for package metascraper-manifest

## [5.45.10](https://github.com/microlinkhq/metascraper/compare/v5.45.9...v5.45.10) (2024-06-03)

**Note:** Version bump only for package metascraper-manifest

## [5.45.9](https://github.com/microlinkhq/metascraper/compare/v5.45.8...v5.45.9) (2024-05-28)

**Note:** Version bump only for package metascraper-manifest

## [5.45.7](https://github.com/microlinkhq/metascraper/compare/v5.45.6...v5.45.7) (2024-05-20)

**Note:** Version bump only for package metascraper-manifest

## [5.45.6](https://github.com/microlinkhq/metascraper/compare/v5.45.5...v5.45.6) (2024-05-19)

**Note:** Version bump only for package metascraper-manifest

# [5.45.0](https://github.com/microlinkhq/metascraper/compare/v5.44.0...v5.45.0) (2024-02-25)

**Note:** Version bump only for package metascraper-manifest

# [5.44.0](https://github.com/microlinkhq/metascraper/compare/v5.43.7...v5.44.0) (2024-02-11)

**Note:** Version bump only for package metascraper-manifest

## [5.43.7](https://github.com/microlinkhq/metascraper/compare/v5.43.6...v5.43.7) (2024-02-10)

**Note:** Version bump only for package metascraper-manifest

## [5.43.6](https://github.com/microlinkhq/metascraper/compare/v5.43.5...v5.43.6) (2024-02-09)

### Bug Fixes

* pass any for keyv types ([711424c](https://github.com/microlinkhq/metascraper/commit/711424c5716fc05567f1cb3fe669750871c7a7c6)), closes [#686](https://github.com/microlinkhq/metascraper/issues/686)

## [5.43.4](https://github.com/microlinkhq/metascraper/compare/v5.43.3...v5.43.4) (2024-01-23)

**Note:** Version bump only for package metascraper-manifest

## [5.43.3](https://github.com/microlinkhq/metascraper/compare/v5.43.2...v5.43.3) (2024-01-17)

**Note:** Version bump only for package metascraper-manifest

## [5.43.1](https://github.com/microlinkhq/metascraper/compare/v5.43.0...v5.43.1) (2024-01-02)

**Note:** Version bump only for package metascraper-manifest

# [5.43.0](https://github.com/microlinkhq/metascraper/compare/v5.42.6...v5.43.0) (2023-12-30)

**Note:** Version bump only for package metascraper-manifest

## [5.42.5](https://github.com/microlinkhq/metascraper/compare/v5.42.4...v5.42.5) (2023-12-20)

**Note:** Version bump only for package metascraper-manifest

## [5.42.2](https://github.com/microlinkhq/metascraper/compare/v5.42.1...v5.42.2) (2023-12-19)

### Bug Fixes

* **types:** use src folder ([#679](https://github.com/microlinkhq/metascraper/issues/679)) ([bbdf735](https://github.com/microlinkhq/metascraper/commit/bbdf735f8c5ab6fcfa0db39728c018e94f289812))

# [5.42.0](https://github.com/microlinkhq/metascraper/compare/v5.41.0...v5.42.0) (2023-12-18)

### Features

* add types for packages ([#677](https://github.com/microlinkhq/metascraper/issues/677)) ([8b8339c](https://github.com/microlinkhq/metascraper/commit/8b8339c4bf9793df17244d2ce7aacc7224540437)), closes [#676](https://github.com/microlinkhq/metascraper/issues/676)

# [5.40.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.40.0) (2023-12-06)

### Features

* **media-provider:** stream support ([#671](https://github.com/microlinkhq/metascraper/issues/671)) ([fec73f8](https://github.com/microlinkhq/metascraper/commit/fec73f80af0541ba00ecaafecd03e823c79856fc))

# [5.39.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.39.0) (2023-11-23)

**Note:** Version bump only for package metascraper-manifest

# [5.38.0](https://github.com/microlinkhq/metascraper/compare/v5.37.2...v5.38.0) (2023-11-09)

### Features

* **logo-favicon:** granular control ([#667](https://github.com/microlinkhq/metascraper/issues/667)) ([5a22fc3](https://github.com/microlinkhq/metascraper/commit/5a22fc33f68b73d990bc7027baad03e138b50a69))

## [5.37.1](https://github.com/microlinkhq/metascraper/compare/v5.37.0...v5.37.1) (2023-09-18)

**Note:** Version bump only for package metascraper-manifest

# [5.36.0](https://github.com/microlinkhq/metascraper/compare/v5.35.2...v5.36.0) (2023-08-16)

**Note:** Version bump only for package metascraper-manifest

## [5.35.2](https://github.com/microlinkhq/metascraper/compare/v5.35.1...v5.35.2) (2023-08-15)

**Note:** Version bump only for package metascraper-manifest

## [5.35.1](https://github.com/microlinkhq/metascraper/compare/v5.35.0...v5.35.1) (2023-08-10)

### Bug Fixes

* use node16 or above ([#653](https://github.com/microlinkhq/metascraper/issues/653)) ([a1ad033](https://github.com/microlinkhq/metascraper/commit/a1ad0332cc74164f40ea7e39a76e811bcfb51c7a))

# [5.35.0](https://github.com/microlinkhq/metascraper/compare/v5.34.10...v5.35.0) (2023-08-09)

**Note:** Version bump only for package metascraper-manifest

## [5.34.10](https://github.com/microlinkhq/metascraper/compare/v5.34.9...v5.34.10) (2023-07-29)

**Note:** Version bump only for package metascraper-manifest

## [5.34.9](https://github.com/microlinkhq/metascraper/compare/v5.34.8...v5.34.9) (2023-07-17)

**Note:** Version bump only for package metascraper-manifest

## [5.34.7](https://github.com/microlinkhq/metascraper/compare/v5.34.6...v5.34.7) (2023-05-29)

**Note:** Version bump only for package metascraper-manifest

## [5.34.6](https://github.com/microlinkhq/metascraper/compare/v5.34.5...v5.34.6) (2023-05-26)

**Note:** Version bump only for package metascraper-manifest

## [5.34.5](https://github.com/microlinkhq/metascraper/compare/v5.34.4...v5.34.5) (2023-05-05)

**Note:** Version bump only for package metascraper-manifest

## [5.34.4](https://github.com/microlinkhq/metascraper/compare/v5.34.3...v5.34.4) (2023-05-03)

**Note:** Version bump only for package metascraper-manifest

## [5.34.3](https://github.com/microlinkhq/metascraper/compare/v5.34.2...v5.34.3) (2023-04-24)

**Note:** Version bump only for package metascraper-manifest

## [5.34.2](https://github.com/microlinkhq/metascraper/compare/v5.34.1...v5.34.2) (2023-04-03)

**Note:** Version bump only for package metascraper-manifest

## [5.34.1](https://github.com/microlinkhq/metascraper/compare/v5.34.0...v5.34.1) (2023-03-29)

**Note:** Version bump only for package metascraper-manifest

## [5.33.9](https://github.com/microlinkhq/metascraper/compare/v5.33.8...v5.33.9) (2023-03-09)

**Note:** Version bump only for package metascraper-manifest

## [5.33.8](https://github.com/microlinkhq/metascraper/compare/v5.33.7...v5.33.8) (2023-02-07)

**Note:** Version bump only for package metascraper-manifest

## [5.33.7](https://github.com/microlinkhq/metascraper/compare/v5.33.6...v5.33.7) (2023-01-30)

**Note:** Version bump only for package metascraper-manifest

## [5.33.5](https://github.com/microlinkhq/metascraper/compare/v5.33.4...v5.33.5) (2023-01-23)

**Note:** Version bump only for package metascraper-manifest

## [5.33.4](https://github.com/microlinkhq/metascraper/compare/v5.33.3...v5.33.4) (2023-01-09)

**Note:** Version bump only for package metascraper-manifest

## [5.33.3](https://github.com/microlinkhq/metascraper/compare/v5.33.2...v5.33.3) (2023-01-03)

**Note:** Version bump only for package metascraper-manifest

## [5.32.4](https://github.com/microlinkhq/metascraper/compare/v5.32.3...v5.32.4) (2022-12-30)

**Note:** Version bump only for package metascraper-manifest

## [5.32.3](https://github.com/microlinkhq/metascraper/compare/v5.32.2...v5.32.3) (2022-12-12)

**Note:** Version bump only for package metascraper-manifest

## [5.32.1](https://github.com/microlinkhq/metascraper/compare/v5.32.0...v5.32.1) (2022-11-21)

**Note:** Version bump only for package metascraper-manifest

## [5.31.3](https://github.com/microlinkhq/metascraper/compare/v5.31.2...v5.31.3) (2022-11-11)

**Note:** Version bump only for package metascraper-manifest

## [5.31.2](https://github.com/microlinkhq/metascraper/compare/v5.31.1...v5.31.2) (2022-11-11)

**Note:** Version bump only for package metascraper-manifest

## [5.31.1](https://github.com/microlinkhq/metascraper/compare/v5.31.0...v5.31.1) (2022-09-24)

**Note:** Version bump only for package metascraper-manifest

## [5.30.4](https://github.com/microlinkhq/metascraper/compare/v5.30.3...v5.30.4) (2022-09-02)

**Note:** Version bump only for package metascraper-manifest

## [5.30.3](https://github.com/microlinkhq/metascraper/compare/v5.30.2...v5.30.3) (2022-08-22)

**Note:** Version bump only for package metascraper-manifest

## [5.30.2](https://github.com/microlinkhq/metascraper/compare/v5.30.1...v5.30.2) (2022-08-13)

**Note:** Version bump only for package metascraper-manifest

## [5.30.1](https://github.com/microlinkhq/metascraper/compare/v5.30.0...v5.30.1) (2022-08-05)

**Note:** Version bump only for package metascraper-manifest

# [5.30.0](https://github.com/microlinkhq/metascraper/compare/v5.29.18...v5.30.0) (2022-07-21)

### Features

* **manifest:** support data uris ([#572](https://github.com/microlinkhq/metascraper/issues/572)) ([91ce4aa](https://github.com/microlinkhq/metascraper/commit/91ce4aa4c6b94d51572a88567d600771c955bb94))

## [5.29.15](https://github.com/microlinkhq/metascraper/compare/v5.29.14...v5.29.15) (2022-07-09)

**Note:** Version bump only for package metascraper-manifest

## [5.29.14](https://github.com/microlinkhq/metascraper/compare/v5.29.13...v5.29.14) (2022-06-30)

**Note:** Version bump only for package metascraper-manifest

## [5.29.13](https://github.com/microlinkhq/metascraper/compare/v5.29.12...v5.29.13) (2022-06-29)

**Note:** Version bump only for package metascraper-manifest

## [5.29.11](https://github.com/microlinkhq/metascraper/compare/v5.29.10...v5.29.11) (2022-06-21)

**Note:** Version bump only for package metascraper-manifest

## [5.29.10](https://github.com/microlinkhq/metascraper/compare/v5.29.9...v5.29.10) (2022-06-18)

**Note:** Version bump only for package metascraper-manifest

## [5.29.7](https://github.com/microlinkhq/metascraper/compare/v5.29.6...v5.29.7) (2022-05-29)

**Note:** Version bump only for package metascraper-manifest

## [5.29.6](https://github.com/microlinkhq/metascraper/compare/v5.29.5...v5.29.6) (2022-05-24)

**Note:** Version bump only for package metascraper-manifest

## [5.29.5](https://github.com/microlinkhq/metascraper/compare/v5.29.4...v5.29.5) (2022-05-23)

**Note:** Version bump only for package metascraper-manifest

## [5.29.3](https://github.com/microlinkhq/metascraper/compare/v5.29.2...v5.29.3) (2022-04-11)

**Note:** Version bump only for package metascraper-manifest

## [5.29.1](https://github.com/microlinkhq/metascraper/compare/v5.29.0...v5.29.1) (2022-04-08)

**Note:** Version bump only for package metascraper-manifest

# [5.29.0](https://github.com/microlinkhq/metascraper/compare/v5.28.9...v5.29.0) (2022-04-03)

**Note:** Version bump only for package metascraper-manifest

## [5.28.9](https://github.com/microlinkhq/metascraper/compare/v5.28.8...v5.28.9) (2022-04-03)

**Note:** Version bump only for package metascraper-manifest

## [5.28.4](https://github.com/microlinkhq/metascraper/compare/v5.28.3...v5.28.4) (2022-03-28)

**Note:** Version bump only for package metascraper-manifest

## [5.28.2](https://github.com/microlinkhq/metascraper/compare/v5.28.1...v5.28.2) (2022-03-27)

**Note:** Version bump only for package metascraper-manifest

## [5.28.1](https://github.com/microlinkhq/metascraper/compare/v5.28.0...v5.28.1) (2022-03-25)

**Note:** Version bump only for package metascraper-manifest

## [5.27.1](https://github.com/microlinkhq/metascraper/compare/v5.27.0...v5.27.1) (2022-03-24)

**Note:** Version bump only for package metascraper-manifest

## [5.26.2](https://github.com/microlinkhq/metascraper/compare/v5.26.1...v5.26.2) (2022-03-18)

**Note:** Version bump only for package metascraper-manifest

# [5.26.0](https://github.com/microlinkhq/metascraper/compare/v5.25.8...v5.26.0) (2022-03-13)

**Note:** Version bump only for package metascraper-manifest

## [5.25.8](https://github.com/microlinkhq/metascraper/compare/v5.25.7...v5.25.8) (2022-02-01)

### Bug Fixes

* **manifest:** ensure at least one icon is present ([dc7e346](https://github.com/microlinkhq/metascraper/commit/dc7e346bca7f46e6eac179a79dbc5522c697501b))

## [5.25.7](https://github.com/microlinkhq/metascraper/compare/v5.25.6...v5.25.7) (2022-01-04)

**Note:** Version bump only for package metascraper-manifest

## [5.25.6](https://github.com/microlinkhq/metascraper/compare/v5.25.5...v5.25.6) (2021-12-28)

**Note:** Version bump only for package metascraper-manifest

## [5.25.5](https://github.com/microlinkhq/metascraper/compare/v5.25.4...v5.25.5) (2021-12-07)

**Note:** Version bump only for package metascraper-manifest

## [5.25.4](https://github.com/microlinkhq/metascraper/compare/v5.25.3...v5.25.4) (2021-12-01)

**Note:** Version bump only for package metascraper-manifest

## [5.25.2](https://github.com/microlinkhq/metascraper/compare/v5.25.1...v5.25.2) (2021-11-19)

**Note:** Version bump only for package metascraper-manifest

## [5.25.1](https://github.com/microlinkhq/metascraper/compare/v5.25.0...v5.25.1) (2021-11-15)

**Note:** Version bump only for package metascraper-manifest

# [5.25.0](https://github.com/microlinkhq/metascraper/compare/v5.24.9...v5.25.0) (2021-10-24)

### Features

* add `metascraper-manifest` package ([#465](https://github.com/microlinkhq/metascraper/issues/465)) ([40a6abb](https://github.com/microlinkhq/metascraper/commit/40a6abb02eb67225ef2daafa1d7cb60f16783210))
