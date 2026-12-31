# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.15](https://github.com/microlinkhq/metascraper/compare/v7.0.14...v7.0.15) (2026-12-31)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.14](https://github.com/microlinkhq/metascraper/compare/v7.0.13...v7.0.14) (2026-12-31)

**Note:** Version bump only for package metascraper-logo-favicon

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

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.9](https://github.com/microlinkhq/metascraper/compare/v7.0.8...v7.0.9) (2026-12-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.8](https://github.com/microlinkhq/metascraper/compare/v7.0.7...v7.0.8) (2026-12-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.7](https://github.com/microlinkhq/metascraper/compare/v7.0.6...v7.0.7) (2026-12-28)

### Performance Improvements

* search the document once for its meta and itemprop tags ([#989](https://github.com/microlinkhq/metascraper/issues/989)) ([f988758](https://github.com/microlinkhq/metascraper/commit/f988758d850d01c002d7c9bc6df61725f3bbd386))

## [7.0.6](https://github.com/microlinkhq/metascraper/compare/v7.0.5...v7.0.6) (2026-12-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.5](https://github.com/microlinkhq/metascraper/compare/v7.0.4...v7.0.5) (2026-12-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.4](https://github.com/microlinkhq/metascraper/compare/v7.0.3...v7.0.4) (2026-12-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.3](https://github.com/microlinkhq/metascraper/compare/v7.0.2...v7.0.3) (2026-12-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.2](https://github.com/microlinkhq/metascraper/compare/v7.0.1...v7.0.2) (2026-12-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [7.0.1](https://github.com/microlinkhq/metascraper/compare/v7.0.0...v7.0.1) (2026-12-26)

**Note:** Version bump only for package metascraper-logo-favicon

# [7.0.0](https://github.com/microlinkhq/metascraper/compare/v6.0.12...v7.0.0) (2026-12-25)

* feat!: move to got 16 (#985) ([91b5dfc](https://github.com/microlinkhq/metascraper/commit/91b5dfc2ab012fd7be2eebf03c4b16a596dd751c)), references [#985](https://github.com/microlinkhq/metascraper/issues/985)

### BREAKING CHANGES

* `gotOpts` follows got 16. `lookup` is now `dnsLookup`, `timeout` and `retry` are objects where the package calls got itself, and the packages need Node.js 22.12 or later. `metascraper-logo-bimi` declares Node.js 24.

## [6.0.12](https://github.com/microlinkhq/metascraper/compare/v6.0.11...v6.0.12) (2026-12-23)

### Bug Fixes

* **logo-favicon,manifest:** rank icons with several sizes by the biggest one ([#981](https://github.com/microlinkhq/metascraper/issues/981)) ([e0855b3](https://github.com/microlinkhq/metascraper/commit/e0855b3eef67c7cddf074671782ad359d1fc050c))

## [6.0.11](https://github.com/microlinkhq/metascraper/compare/v6.0.10...v6.0.11) (2026-12-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.10](https://github.com/microlinkhq/metascraper/compare/v6.0.9...v6.0.10) (2026-12-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.9](https://github.com/microlinkhq/metascraper/compare/v6.0.8...v6.0.9) (2026-12-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.8](https://github.com/microlinkhq/metascraper/compare/v6.0.7...v6.0.8) (2026-12-12)

### Bug Fixes

* **types:** declare every package the published index.d.ts files import ([#974](https://github.com/microlinkhq/metascraper/issues/974)) ([11ce63c](https://github.com/microlinkhq/metascraper/commit/11ce63c8fbbebb665e22e0e52d1661e7f9063375)), closes [#969](https://github.com/microlinkhq/metascraper/issues/969)

## [6.0.7](https://github.com/microlinkhq/metascraper/compare/v6.0.6...v6.0.7) (2026-12-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.6](https://github.com/microlinkhq/metascraper/compare/v6.0.5...v6.0.6) (2026-12-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.4](https://github.com/microlinkhq/metascraper/compare/v6.0.3...v6.0.4) (2026-12-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [6.0.1](https://github.com/microlinkhq/metascraper/compare/v6.0.0...v6.0.1) (2026-12-10)

**Note:** Version bump only for package metascraper-logo-favicon

# [6.0.0](https://github.com/microlinkhq/metascraper/compare/v5.61.1...v6.0.0) (2026-12-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.61.1](https://github.com/microlinkhq/metascraper/compare/v5.61.0...v5.61.1) (2026-12-10)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.61.0](https://github.com/microlinkhq/metascraper/compare/v5.60.13...v5.61.0) (2026-12-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.60.9](https://github.com/microlinkhq/metascraper/compare/v5.60.8...v5.60.9) (2026-12-09)

### Bug Fixes

* **logo-favicon:** pass content types, not the tuple, for <link> icons ([#946](https://github.com/microlinkhq/metascraper/issues/946)) ([b71b8cc](https://github.com/microlinkhq/metascraper/commit/b71b8cc0982ea19b32f4b339faff1d2b4ce14238)), closes [#930](https://github.com/microlinkhq/metascraper/issues/930)

## [5.60.7](https://github.com/microlinkhq/metascraper/compare/v5.60.6...v5.60.7) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.60.4](https://github.com/microlinkhq/metascraper/compare/v5.60.3...v5.60.4) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.60.3](https://github.com/microlinkhq/metascraper/compare/v5.60.2...v5.60.3) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.60.2](https://github.com/microlinkhq/metascraper/compare/v5.60.1...v5.60.2) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.60.1](https://github.com/microlinkhq/metascraper/compare/v5.60.0...v5.60.1) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.59.7](https://github.com/microlinkhq/metascraper/compare/v5.59.6...v5.59.7) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.59.6](https://github.com/microlinkhq/metascraper/compare/v5.59.5...v5.59.6) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.59.5](https://github.com/microlinkhq/metascraper/compare/v5.59.4...v5.59.5) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.59.4](https://github.com/microlinkhq/metascraper/compare/v5.59.3...v5.59.4) (2026-12-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.59.3](https://github.com/microlinkhq/metascraper/compare/v5.59.2...v5.59.3) (2026-12-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.13](https://github.com/microlinkhq/metascraper/compare/v5.58.12...v5.58.13) (2026-12-05)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.12](https://github.com/microlinkhq/metascraper/compare/v5.58.11...v5.58.12) (2026-12-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.11](https://github.com/microlinkhq/metascraper/compare/v5.58.10...v5.58.11) (2026-11-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.10](https://github.com/microlinkhq/metascraper/compare/v5.58.9...v5.58.10) (2026-11-26)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.7](https://github.com/microlinkhq/metascraper/compare/v5.58.6...v5.58.7) (2026-11-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.4](https://github.com/microlinkhq/metascraper/compare/v5.58.3...v5.58.4) (2026-10-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.58.1](https://github.com/microlinkhq/metascraper/compare/v5.58.0...v5.58.1) (2026-09-17)

### Bug Fixes

* use @kikobeats/got to support Node.js 24.20 ([#881](https://github.com/microlinkhq/metascraper/issues/881)) ([41a626b](https://github.com/microlinkhq/metascraper/commit/41a626b911a7e5297e6b0854c109a54ec8e765d7)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

## [5.56.2](https://github.com/microlinkhq/metascraper/compare/v5.56.1...v5.56.2) (2026-08-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.55.2](https://github.com/microlinkhq/metascraper/compare/v5.55.1...v5.55.2) (2026-08-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.55.1](https://github.com/microlinkhq/metascraper/compare/v5.55.0...v5.55.1) (2026-08-10)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.55.0](https://github.com/microlinkhq/metascraper/compare/v5.54.1...v5.55.0) (2026-08-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.54.1](https://github.com/microlinkhq/metascraper/compare/v5.54.0...v5.54.1) (2026-08-07)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.54.0](https://github.com/microlinkhq/metascraper/compare/v5.53.1...v5.54.0) (2026-08-07)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.53.1](https://github.com/microlinkhq/metascraper/compare/v5.53.0...v5.53.1) (2026-08-02)

### Bug Fixes

* keep the favicon body under reachable-url v2 ([#865](https://github.com/microlinkhq/metascraper/issues/865)) ([ce4536f](https://github.com/microlinkhq/metascraper/commit/ce4536f173309c6e7fa429f3d953178336100e7b))

# [5.53.0](https://github.com/microlinkhq/metascraper/compare/v5.52.1...v5.53.0) (2026-07-30)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.52.0](https://github.com/microlinkhq/metascraper/compare/v5.51.2...v5.52.0) (2026-07-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.51.1](https://github.com/microlinkhq/metascraper/compare/v5.51.0...v5.51.1) (2026-06-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.50.6](https://github.com/microlinkhq/metascraper/compare/v5.50.5...v5.50.6) (2026-06-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.50.5](https://github.com/microlinkhq/metascraper/compare/v5.50.4...v5.50.5) (2026-06-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.50.3](https://github.com/microlinkhq/metascraper/compare/v5.50.2...v5.50.3) (2026-05-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.50.1](https://github.com/microlinkhq/metascraper/compare/v5.50.0...v5.50.1) (2026-04-14)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.50.0](https://github.com/microlinkhq/metascraper/compare/v5.49.25...v5.50.0) (2026-03-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.25](https://github.com/microlinkhq/metascraper/compare/v5.49.24...v5.49.25) (2026-03-07)

### Performance Improvements

* **logo-favicon:** reduce favicon candidate allocations ([#814](https://github.com/microlinkhq/metascraper/issues/814)) ([d2f4291](https://github.com/microlinkhq/metascraper/commit/d2f429164af7f2d32c6c63ca21e940d13584eb2b))

## [5.49.24](https://github.com/microlinkhq/metascraper/compare/v5.49.23...v5.49.24) (2026-02-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.23](https://github.com/microlinkhq/metascraper/compare/v5.49.22...v5.49.23) (2026-02-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.21](https://github.com/microlinkhq/metascraper/compare/v5.49.20...v5.49.21) (2026-01-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.19](https://github.com/microlinkhq/metascraper/compare/v5.49.18...v5.49.19) (2026-01-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.17](https://github.com/microlinkhq/metascraper/compare/v5.49.16...v5.49.17) (2026-01-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.16](https://github.com/microlinkhq/metascraper/compare/v5.49.15...v5.49.16) (2026-01-22)

### Bug Fixes

* **helpers:** handle invalid data uris ([#788](https://github.com/microlinkhq/metascraper/issues/788)) ([ccad74d](https://github.com/microlinkhq/metascraper/commit/ccad74db0ab4013e8c37dd2eec5ce02218f75b47))

## [5.49.15](https://github.com/microlinkhq/metascraper/compare/v5.49.14...v5.49.15) (2025-12-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.12](https://github.com/microlinkhq/metascraper/compare/v5.49.11...v5.49.12) (2025-12-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.7](https://github.com/microlinkhq/metascraper/compare/v5.49.6...v5.49.7) (2025-12-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.5](https://github.com/microlinkhq/metascraper/compare/v5.49.4...v5.49.5) (2025-10-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.2](https://github.com/microlinkhq/metascraper/compare/v5.49.1...v5.49.2) (2025-09-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.49.1](https://github.com/microlinkhq/metascraper/compare/v5.49.0...v5.49.1) (2025-06-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.47.2](https://github.com/microlinkhq/metascraper/compare/v5.47.1...v5.47.2) (2025-06-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.47.1](https://github.com/microlinkhq/metascraper/compare/v5.47.0...v5.47.1) (2025-06-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.18](https://github.com/microlinkhq/metascraper/compare/v5.46.17...v5.46.18) (2025-05-25)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.17](https://github.com/microlinkhq/metascraper/compare/v5.46.16...v5.46.17) (2025-05-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.15](https://github.com/microlinkhq/metascraper/compare/v5.46.14...v5.46.15) (2025-05-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.14](https://github.com/microlinkhq/metascraper/compare/v5.46.13...v5.46.14) (2025-05-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.11](https://github.com/microlinkhq/metascraper/compare/v5.46.10...v5.46.11) (2025-04-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.10](https://github.com/microlinkhq/metascraper/compare/v5.46.9...v5.46.10) (2025-04-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.9](https://github.com/microlinkhq/metascraper/compare/v5.46.8...v5.46.9) (2025-03-08)

### Bug Fixes

* **logo-favicon:** check content-type correctly ([e98c1ca](https://github.com/microlinkhq/metascraper/commit/e98c1cafb2c691b0ba51361ddcf5698d5550452a))

## [5.46.8](https://github.com/microlinkhq/metascraper/compare/v5.46.7...v5.46.8) (2025-02-03)

### Bug Fixes

* **logo-favicon:** ensure body is present ([ae909c5](https://github.com/microlinkhq/metascraper/commit/ae909c5309c49c9b64310dacc9a51c385dabdf6c))

### Performance Improvements

* **logo-favicon:** use raw comparison ([a2ecb27](https://github.com/microlinkhq/metascraper/commit/a2ecb278a8f80a3a7fa67bd21d02149b2a833374))

## [5.46.5](https://github.com/microlinkhq/metascraper/compare/v5.46.4...v5.46.5) (2025-01-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.4](https://github.com/microlinkhq/metascraper/compare/v5.46.3...v5.46.4) (2025-01-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.46.1](https://github.com/microlinkhq/metascraper/compare/v5.46.0...v5.46.1) (2025-01-13)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.46.0-beta.0](https://github.com/microlinkhq/metascraper/compare/v5.45.29...v5.46.0-beta.0) (2025-01-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.28](https://github.com/microlinkhq/metascraper/compare/v5.45.27...v5.45.28) (2025-01-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.26](https://github.com/microlinkhq/metascraper/compare/v5.45.25...v5.45.26) (2024-11-26)

### Bug Fixes

* **logo-favicon:** don't resolve roo path as logo ([16cff65](https://github.com/microlinkhq/metascraper/commit/16cff653f1f920b62e3d5ca2ff5fb4ecf230bb0c))

## [5.45.25](https://github.com/microlinkhq/metascraper/compare/v5.45.24...v5.45.25) (2024-10-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.24](https://github.com/microlinkhq/metascraper/compare/v5.45.23...v5.45.24) (2024-10-05)

### Bug Fixes

* linter ([05c4d30](https://github.com/microlinkhq/metascraper/commit/05c4d305fb3468c493e4e8f48262f20e399b9e9b))
* **metascraper-logo-favicon:** allow URL input and apply priority. closes [#724](https://github.com/microlinkhq/metascraper/issues/724) ([cfe41bb](https://github.com/microlinkhq/metascraper/commit/cfe41bb4ef30ce7d4e6dee418270057706db937c))

## [5.45.22](https://github.com/microlinkhq/metascraper/compare/v5.45.21...v5.45.22) (2024-07-25)

### Bug Fixes

* **logo-favicon:** pass resolveFaviconUrl ([92d1030](https://github.com/microlinkhq/metascraper/commit/92d1030b8e50baae8a3f38279da80d8acf904b58))

## [5.45.21](https://github.com/microlinkhq/metascraper/compare/v5.45.20...v5.45.21) (2024-07-15)

### Bug Fixes

* **logo-favicon:** expose resolveFaviconUrl ([e4ede2d](https://github.com/microlinkhq/metascraper/commit/e4ede2d93340dbacca05e80e0bdb3e3ecf8e1acb))

## [5.45.20](https://github.com/microlinkhq/metascraper/compare/v5.45.19...v5.45.20) (2024-07-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.12](https://github.com/microlinkhq/metascraper/compare/v5.45.11...v5.45.12) (2024-06-18)

### Bug Fixes

* **logo-favicon:** verify body first character ([a3665f4](https://github.com/microlinkhq/metascraper/commit/a3665f4fd2e2ccfb16020ecebbeed23f95e66715))

## [5.45.11](https://github.com/microlinkhq/metascraper/compare/v5.45.10...v5.45.11) (2024-06-17)

### Bug Fixes

* ensure favicon detect in markup is expected content-type ([e366887](https://github.com/microlinkhq/metascraper/commit/e3668875f56dd6264615fe084c4df73acdd679d3))

## [5.45.10](https://github.com/microlinkhq/metascraper/compare/v5.45.9...v5.45.10) (2024-06-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.9](https://github.com/microlinkhq/metascraper/compare/v5.45.8...v5.45.9) (2024-05-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.7](https://github.com/microlinkhq/metascraper/compare/v5.45.6...v5.45.7) (2024-05-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.6](https://github.com/microlinkhq/metascraper/compare/v5.45.5...v5.45.6) (2024-05-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.45.2](https://github.com/microlinkhq/metascraper/compare/v5.45.1...v5.45.2) (2024-03-14)

### Bug Fixes

* **logo-favicon:** ensure url exists ([989448e](https://github.com/microlinkhq/metascraper/commit/989448e37d1ef5839ca8cd123ca09029988ea1e7))

# [5.45.0](https://github.com/microlinkhq/metascraper/compare/v5.44.0...v5.45.0) (2024-02-25)

### Bug Fixes

* **logo-favicon:** favicon.ico with valid content-type ([4c7007d](https://github.com/microlinkhq/metascraper/commit/4c7007d0b6ac76a24d9bf7b2fc8dd5fb31cf0906))

### Features

* **logo-favicon:** add favicon.png support ([8f68b3e](https://github.com/microlinkhq/metascraper/commit/8f68b3e496abf016b1fa472d0e11453246f52b27))

# [5.44.0](https://github.com/microlinkhq/metascraper/compare/v5.43.7...v5.44.0) (2024-02-11)

### Features

* **logo:** ensure logo from markup is reachable ([9f81b91](https://github.com/microlinkhq/metascraper/commit/9f81b91b64d55c47e2d0a8821b72202cefdf554d))

## [5.43.7](https://github.com/microlinkhq/metascraper/compare/v5.43.6...v5.43.7) (2024-02-10)

### Bug Fixes

* **logo:** avoid data uri with no length ([e4f7eed](https://github.com/microlinkhq/metascraper/commit/e4f7eed5b6ab34ea02d075241ebf16ed4823256a))

## [5.43.6](https://github.com/microlinkhq/metascraper/compare/v5.43.5...v5.43.6) (2024-02-09)

### Bug Fixes

* pass any for keyv types ([711424c](https://github.com/microlinkhq/metascraper/commit/711424c5716fc05567f1cb3fe669750871c7a7c6)), closes [#686](https://github.com/microlinkhq/metascraper/issues/686)

## [5.43.4](https://github.com/microlinkhq/metascraper/compare/v5.43.3...v5.43.4) (2024-01-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.43.3](https://github.com/microlinkhq/metascraper/compare/v5.43.2...v5.43.3) (2024-01-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.43.1](https://github.com/microlinkhq/metascraper/compare/v5.43.0...v5.43.1) (2024-01-02)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.43.0](https://github.com/microlinkhq/metascraper/compare/v5.42.6...v5.43.0) (2023-12-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.42.5](https://github.com/microlinkhq/metascraper/compare/v5.42.4...v5.42.5) (2023-12-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.42.4](https://github.com/microlinkhq/metascraper/compare/v5.42.3...v5.42.4) (2023-12-19)

### Bug Fixes

* **metascraper-logo-favicon:** types reference in package.json ([#680](https://github.com/microlinkhq/metascraper/issues/680)) ([ea74174](https://github.com/microlinkhq/metascraper/commit/ea74174fde394248d55263a14a2b38577e5d01f4))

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

**Note:** Version bump only for package metascraper-logo-favicon

# [5.38.0](https://github.com/microlinkhq/metascraper/compare/v5.37.2...v5.38.0) (2023-11-09)

### Features

* **logo-favicon:** granular control ([#667](https://github.com/microlinkhq/metascraper/issues/667)) ([5a22fc3](https://github.com/microlinkhq/metascraper/commit/5a22fc33f68b73d990bc7027baad03e138b50a69))

## [5.37.1](https://github.com/microlinkhq/metascraper/compare/v5.37.0...v5.37.1) (2023-09-18)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.36.0](https://github.com/microlinkhq/metascraper/compare/v5.35.2...v5.36.0) (2023-08-16)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.35.2](https://github.com/microlinkhq/metascraper/compare/v5.35.1...v5.35.2) (2023-08-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.35.1](https://github.com/microlinkhq/metascraper/compare/v5.35.0...v5.35.1) (2023-08-10)

### Bug Fixes

* use node16 or above ([#653](https://github.com/microlinkhq/metascraper/issues/653)) ([a1ad033](https://github.com/microlinkhq/metascraper/commit/a1ad0332cc74164f40ea7e39a76e811bcfb51c7a))

# [5.35.0](https://github.com/microlinkhq/metascraper/compare/v5.34.10...v5.35.0) (2023-08-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.10](https://github.com/microlinkhq/metascraper/compare/v5.34.9...v5.34.10) (2023-07-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.9](https://github.com/microlinkhq/metascraper/compare/v5.34.8...v5.34.9) (2023-07-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.7](https://github.com/microlinkhq/metascraper/compare/v5.34.6...v5.34.7) (2023-05-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.6](https://github.com/microlinkhq/metascraper/compare/v5.34.5...v5.34.6) (2023-05-26)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.4](https://github.com/microlinkhq/metascraper/compare/v5.34.3...v5.34.4) (2023-05-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.3](https://github.com/microlinkhq/metascraper/compare/v5.34.2...v5.34.3) (2023-04-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.2](https://github.com/microlinkhq/metascraper/compare/v5.34.1...v5.34.2) (2023-04-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.34.1](https://github.com/microlinkhq/metascraper/compare/v5.34.0...v5.34.1) (2023-03-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.33.8](https://github.com/microlinkhq/metascraper/compare/v5.33.7...v5.33.8) (2023-02-07)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.33.7](https://github.com/microlinkhq/metascraper/compare/v5.33.6...v5.33.7) (2023-01-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.33.5](https://github.com/microlinkhq/metascraper/compare/v5.33.4...v5.33.5) (2023-01-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.33.4](https://github.com/microlinkhq/metascraper/compare/v5.33.3...v5.33.4) (2023-01-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.33.3](https://github.com/microlinkhq/metascraper/compare/v5.33.2...v5.33.3) (2023-01-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.32.4](https://github.com/microlinkhq/metascraper/compare/v5.32.3...v5.32.4) (2022-12-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.32.3](https://github.com/microlinkhq/metascraper/compare/v5.32.2...v5.32.3) (2022-12-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.32.2](https://github.com/microlinkhq/metascraper/compare/v5.32.1...v5.32.2) (2022-11-29)

### Bug Fixes

* **logo-favicon:** ignore 3xx favicon url ([#602](https://github.com/microlinkhq/metascraper/issues/602)) ([d3477d9](https://github.com/microlinkhq/metascraper/commit/d3477d90d4307f6880e8d607e25f4fe520b1fdf8))

## [5.32.1](https://github.com/microlinkhq/metascraper/compare/v5.32.0...v5.32.1) (2022-11-21)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.32.0](https://github.com/microlinkhq/metascraper/compare/v5.31.3...v5.32.0) (2022-11-14)

### Features

* **logo:** use google logo endpoint ([#599](https://github.com/microlinkhq/metascraper/issues/599)) ([f68f93d](https://github.com/microlinkhq/metascraper/commit/f68f93d220fbbedf355b14684976aa7f77fd49cc))

## [5.31.3](https://github.com/microlinkhq/metascraper/compare/v5.31.2...v5.31.3) (2022-11-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.31.2](https://github.com/microlinkhq/metascraper/compare/v5.31.1...v5.31.2) (2022-11-11)

### Performance Improvements

* unify tldts ([#596](https://github.com/microlinkhq/metascraper/issues/596)) ([00a0633](https://github.com/microlinkhq/metascraper/commit/00a0633851bd87b1dcf27c0f0795cb85457eb409))

## [5.31.1](https://github.com/microlinkhq/metascraper/compare/v5.31.0...v5.31.1) (2022-09-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.30.4](https://github.com/microlinkhq/metascraper/compare/v5.30.3...v5.30.4) (2022-09-02)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.30.3](https://github.com/microlinkhq/metascraper/compare/v5.30.2...v5.30.3) (2022-08-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.30.2](https://github.com/microlinkhq/metascraper/compare/v5.30.1...v5.30.2) (2022-08-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.30.1](https://github.com/microlinkhq/metascraper/compare/v5.30.0...v5.30.1) (2022-08-05)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.30.0](https://github.com/microlinkhq/metascraper/compare/v5.29.18...v5.30.0) (2022-07-21)

### Features

* **manifest:** support data uris ([#572](https://github.com/microlinkhq/metascraper/issues/572)) ([91ce4aa](https://github.com/microlinkhq/metascraper/commit/91ce4aa4c6b94d51572a88567d600771c955bb94))

## [5.29.15](https://github.com/microlinkhq/metascraper/compare/v5.29.14...v5.29.15) (2022-07-09)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.14](https://github.com/microlinkhq/metascraper/compare/v5.29.13...v5.29.14) (2022-06-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.13](https://github.com/microlinkhq/metascraper/compare/v5.29.12...v5.29.13) (2022-06-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.11](https://github.com/microlinkhq/metascraper/compare/v5.29.10...v5.29.11) (2022-06-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.10](https://github.com/microlinkhq/metascraper/compare/v5.29.9...v5.29.10) (2022-06-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.7](https://github.com/microlinkhq/metascraper/compare/v5.29.6...v5.29.7) (2022-05-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.6](https://github.com/microlinkhq/metascraper/compare/v5.29.5...v5.29.6) (2022-05-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.5](https://github.com/microlinkhq/metascraper/compare/v5.29.4...v5.29.5) (2022-05-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.3](https://github.com/microlinkhq/metascraper/compare/v5.29.2...v5.29.3) (2022-04-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.29.1](https://github.com/microlinkhq/metascraper/compare/v5.29.0...v5.29.1) (2022-04-08)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.29.0](https://github.com/microlinkhq/metascraper/compare/v5.28.9...v5.29.0) (2022-04-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.28.9](https://github.com/microlinkhq/metascraper/compare/v5.28.8...v5.28.9) (2022-04-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.28.5](https://github.com/microlinkhq/metascraper/compare/v5.28.4...v5.28.5) (2022-03-30)

### Performance Improvements

* **spotify:** remove key query parameters ([#520](https://github.com/microlinkhq/metascraper/issues/520)) ([94e8680](https://github.com/microlinkhq/metascraper/commit/94e868031665010e304b53b5657a0330ba19b13c))

## [5.28.3](https://github.com/microlinkhq/metascraper/compare/v5.28.2...v5.28.3) (2022-03-27)

### Bug Fixes

* **logo-favicon:** dedupe memoize key from input ([1e21849](https://github.com/microlinkhq/metascraper/commit/1e218490f8320a1457805efddb2615dbe62ec64d))

## [5.28.2](https://github.com/microlinkhq/metascraper/compare/v5.28.1...v5.28.2) (2022-03-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.28.1](https://github.com/microlinkhq/metascraper/compare/v5.28.0...v5.28.1) (2022-03-25)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.28.0](https://github.com/microlinkhq/metascraper/compare/v5.27.3...v5.28.0) (2022-03-25)

### Features

* **logo-favicon:** root domain resolution ([#514](https://github.com/microlinkhq/metascraper/issues/514)) ([98f806d](https://github.com/microlinkhq/metascraper/commit/98f806da015d87924c99045d2f8c408a188d9711))

## [5.27.2](https://github.com/microlinkhq/metascraper/compare/v5.27.1...v5.27.2) (2022-03-24)

### Performance Improvements

* **logo-favicon:** memoize urls resolution ([#512](https://github.com/microlinkhq/metascraper/issues/512)) ([20e6c32](https://github.com/microlinkhq/metascraper/commit/20e6c32743e14a23a9982945999e3f2a587b3c98))

## [5.27.1](https://github.com/microlinkhq/metascraper/compare/v5.27.0...v5.27.1) (2022-03-24)

### Bug Fixes

* **logo-favicon:** start relative path with slash ([5d9e628](https://github.com/microlinkhq/metascraper/commit/5d9e628853c10c8f4dd494bfffe08266957deafa))

# [5.26.0](https://github.com/microlinkhq/metascraper/compare/v5.25.8...v5.26.0) (2022-03-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.8](https://github.com/microlinkhq/metascraper/compare/v5.25.7...v5.25.8) (2022-02-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.7](https://github.com/microlinkhq/metascraper/compare/v5.25.6...v5.25.7) (2022-01-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.6](https://github.com/microlinkhq/metascraper/compare/v5.25.5...v5.25.6) (2021-12-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.5](https://github.com/microlinkhq/metascraper/compare/v5.25.4...v5.25.5) (2021-12-07)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.4](https://github.com/microlinkhq/metascraper/compare/v5.25.3...v5.25.4) (2021-12-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.2](https://github.com/microlinkhq/metascraper/compare/v5.25.1...v5.25.2) (2021-11-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.25.1](https://github.com/microlinkhq/metascraper/compare/v5.25.0...v5.25.1) (2021-11-15)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.25.0](https://github.com/microlinkhq/metascraper/compare/v5.24.9...v5.25.0) (2021-10-24)

### Features

* add `metascraper-manifest` package ([#465](https://github.com/microlinkhq/metascraper/issues/465)) ([40a6abb](https://github.com/microlinkhq/metascraper/commit/40a6abb02eb67225ef2daafa1d7cb60f16783210))

## [5.24.9](https://github.com/microlinkhq/metascraper/compare/v5.24.8...v5.24.9) (2021-10-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.24.8](https://github.com/microlinkhq/metascraper/compare/v5.24.7...v5.24.8) (2021-10-02)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.24.7](https://github.com/microlinkhq/metascraper/compare/v5.24.6...v5.24.7) (2021-09-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.24.6](https://github.com/microlinkhq/metascraper/compare/v5.24.5...v5.24.6) (2021-09-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.24.2](https://github.com/microlinkhq/metascraper/compare/v5.24.1...v5.24.2) (2021-08-16)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.24.1](https://github.com/microlinkhq/metascraper/compare/v5.24.0...v5.24.1) (2021-08-09)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.24.0](https://github.com/microlinkhq/metascraper/compare/v5.23.3...v5.24.0) (2021-08-02)

### Features

* avoid null ([#441](https://github.com/microlinkhq/metascraper/issues/441)) ([bc18f7e](https://github.com/microlinkhq/metascraper/commit/bc18f7e62499d5328843f589b772d5d0c4d767be))

## [5.23.3](https://github.com/microlinkhq/metascraper/compare/v5.23.2...v5.23.3) (2021-08-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.23.2](https://github.com/microlinkhq/metascraper/compare/v5.23.1...v5.23.2) (2021-08-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.23.1](https://github.com/microlinkhq/metascraper/compare/v5.23.0...v5.23.1) (2021-07-27)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.23.0](https://github.com/microlinkhq/metascraper/compare/v5.22.11...v5.23.0) (2021-07-26)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.11](https://github.com/microlinkhq/metascraper/compare/v5.22.10...v5.22.11) (2021-07-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.10](https://github.com/microlinkhq/metascraper/compare/v5.22.9...v5.22.10) (2021-07-11)

### Bug Fixes

* **favicon-logo:** avoid wide images ([3bfec5d](https://github.com/microlinkhq/metascraper/commit/3bfec5d39b896bfd8c6b1551389304912106b37b))

## [5.22.9](https://github.com/microlinkhq/metascraper/compare/v5.22.8...v5.22.9) (2021-07-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.8](https://github.com/microlinkhq/metascraper/compare/v5.22.7...v5.22.8) (2021-07-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.7](https://github.com/microlinkhq/metascraper/compare/v5.22.6...v5.22.7) (2021-07-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.5](https://github.com/microlinkhq/metascraper/compare/v5.22.4...v5.22.5) (2021-06-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.4](https://github.com/microlinkhq/metascraper/compare/v5.22.3...v5.22.4) (2021-06-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.2](https://github.com/microlinkhq/metascraper/compare/v5.22.1...v5.22.2) (2021-06-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.22.1](https://github.com/microlinkhq/metascraper/compare/v5.22.0...v5.22.1) (2021-06-09)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.22.0](https://github.com/microlinkhq/metascraper/compare/v5.21.10...v5.22.0) (2021-05-31)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.10](https://github.com/microlinkhq/metascraper/compare/v5.21.9...v5.21.10) (2021-05-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.9](https://github.com/microlinkhq/metascraper/compare/v5.21.8...v5.21.9) (2021-05-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.7](https://github.com/microlinkhq/metascraper/compare/v5.21.6...v5.21.7) (2021-04-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.6](https://github.com/microlinkhq/metascraper/compare/v5.21.5...v5.21.6) (2021-04-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.5](https://github.com/microlinkhq/metascraper/compare/v5.21.4...v5.21.5) (2021-04-05)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.4](https://github.com/microlinkhq/metascraper/compare/v5.21.3...v5.21.4) (2021-03-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.3](https://github.com/microlinkhq/metascraper/compare/v5.21.2...v5.21.3) (2021-03-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.21.2](https://github.com/microlinkhq/metascraper/compare/v5.21.1...v5.21.2) (2021-03-15)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.21.0](https://github.com/microlinkhq/metascraper/compare/v5.20.0...v5.21.0) (2021-03-10)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.20.0](https://github.com/microlinkhq/metascraper/compare/v5.19.2...v5.20.0) (2021-03-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.19.1](https://github.com/microlinkhq/metascraper/compare/v5.19.0...v5.19.1) (2021-02-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.12](https://github.com/microlinkhq/metascraper/compare/v5.18.11...v5.18.12) (2021-02-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.10](https://github.com/microlinkhq/metascraper/compare/v5.18.9...v5.18.10) (2021-02-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.9](https://github.com/microlinkhq/metascraper/compare/v5.18.8...v5.18.9) (2021-02-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.6](https://github.com/microlinkhq/metascraper/compare/v5.18.5...v5.18.6) (2021-02-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.5](https://github.com/microlinkhq/metascraper/compare/v5.18.4...v5.18.5) (2021-02-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.4](https://github.com/microlinkhq/metascraper/compare/v5.18.3...v5.18.4) (2021-02-16)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.2](https://github.com/microlinkhq/metascraper/compare/v5.18.1...v5.18.2) (2021-02-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.18.1](https://github.com/microlinkhq/metascraper/compare/v5.18.0...v5.18.1) (2021-02-07)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.18.0](https://github.com/microlinkhq/metascraper/compare/v5.17.0...v5.18.0) (2021-02-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.16](https://github.com/microlinkhq/metascraper/compare/v5.16.15...v5.16.16) (2021-01-26)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.15](https://github.com/microlinkhq/metascraper/compare/v5.16.14...v5.16.15) (2021-01-25)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.14](https://github.com/microlinkhq/metascraper/compare/v5.16.13...v5.16.14) (2021-01-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.13](https://github.com/microlinkhq/metascraper/compare/v5.16.12...v5.16.13) (2021-01-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.11](https://github.com/microlinkhq/metascraper/compare/v5.16.10...v5.16.11) (2021-01-10)

### Bug Fixes

* **iframe:** ensure oembed url is absolute ([#342](https://github.com/microlinkhq/metascraper/issues/342)) ([31d4a50](https://github.com/microlinkhq/metascraper/commit/31d4a50a32f0663c809ac413423701f5b977e844))

## [5.16.9](https://github.com/microlinkhq/metascraper/compare/v5.16.8...v5.16.9) (2021-01-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.7](https://github.com/microlinkhq/metascraper/compare/v5.16.6...v5.16.7) (2021-01-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.6](https://github.com/microlinkhq/metascraper/compare/v5.16.5...v5.16.6) (2020-12-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.5](https://github.com/microlinkhq/metascraper/compare/v5.16.4...v5.16.5) (2020-12-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.16.3](https://github.com/microlinkhq/metascraper/compare/v5.16.2...v5.16.3) (2020-12-28)

### Bug Fixes

* package link reference ([802e629](https://github.com/microlinkhq/metascraper/commit/802e629352affd0c660d970be8728b2542d2a61f)), closes [#335](https://github.com/microlinkhq/metascraper/issues/335)

# [5.16.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.15.4...v5.16.0) (2020-12-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.15.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.15.3...v5.15.4) (2020-12-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.15.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.15.2...v5.15.3) (2020-12-17)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.15.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.27...v5.15.0) (2020-12-03)

### Bug Fixes

* memoize resolver function ([#326](https://github.com/microlinkhq/metascraper-logo-favicon/issues/326)) ([b0ea8b8](https://github.com/microlinkhq/metascraper-logo-favicon/commit/b0ea8b80aa4c6dbabc1ad91776911ac21ebe94c7))

## [5.14.26](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.25...v5.14.26) (2020-11-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.22](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.21...v5.14.22) (2020-11-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.20](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.19...v5.14.20) (2020-11-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.18](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.17...v5.14.18) (2020-10-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.17](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.16...v5.14.17) (2020-10-14)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.16](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.15...v5.14.16) (2020-10-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.15](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.14...v5.14.15) (2020-10-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.14](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.13...v5.14.14) (2020-09-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.13](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.12...v5.14.13) (2020-09-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.12](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.11...v5.14.12) (2020-09-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.11](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.10...v5.14.11) (2020-09-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.9](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.8...v5.14.9) (2020-09-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.7](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.6...v5.14.7) (2020-08-31)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.4...v5.14.5) (2020-08-25)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.3...v5.14.4) (2020-08-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.2...v5.14.3) (2020-08-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.14.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.14.1...v5.14.2) (2020-08-10)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.13.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.13.1...v5.13.2) (2020-08-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.13.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.13.0...v5.13.1) (2020-07-28)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.19](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.18...v5.12.19) (2020-07-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.18](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.17...v5.12.18) (2020-07-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.17](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.16...v5.12.17) (2020-07-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.16](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.15...v5.12.16) (2020-07-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.15](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.14...v5.12.15) (2020-07-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.14](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.13...v5.12.14) (2020-07-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.13](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.12...v5.12.13) (2020-07-05)

### Bug Fixes

* handle null urls ([fdbec2d](https://github.com/microlinkhq/metascraper-logo-favicon/commit/fdbec2db80d63122df7b950d749d23a9b7aa9192))

## [5.12.11](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.10...v5.12.11) (2020-07-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.12.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.12.5...v5.12.6) (2020-06-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.21](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.20...v5.11.21) (2020-06-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.20](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.19...v5.11.20) (2020-06-06)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.19](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.18...v5.11.19) (2020-06-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.16](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.15...v5.11.16) (2020-05-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.14](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.13...v5.11.14) (2020-05-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.13](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.12...v5.11.13) (2020-05-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.12](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.11...v5.11.12) (2020-05-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.11](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.10...v5.11.11) (2020-04-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.10](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.9...v5.11.10) (2020-04-27)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.9](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.8...v5.11.9) (2020-04-14)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.8](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.7...v5.11.8) (2020-04-04)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.5...v5.11.6) (2020-03-05)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.3...v5.11.4) (2020-02-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.1...v5.11.2) (2020-02-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.11.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.11.0...v5.11.1) (2020-02-13)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.11.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.10.7...v5.11.0) (2020-02-02)

### Features

* update got ([f11838b](https://github.com/microlinkhq/metascraper-logo-favicon/commit/f11838b20742a60a87124878ade2761b31828b7f))

## [5.10.7](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.10.6...v5.10.7) (2020-02-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.10.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.10.5...v5.10.6) (2020-01-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.10.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.10.4...v5.10.5) (2020-01-18)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.10.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.10.2...v5.10.3) (2020-01-15)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.9.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.9.4...v5.9.5) (2020-01-07)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.13](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.12...v5.8.13) (2019-12-21)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.12](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.11...v5.8.12) (2019-12-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.10](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.9...v5.8.10) (2019-12-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.9](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.8...v5.8.9) (2019-11-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.7](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.6...v5.8.7) (2019-11-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.5...v5.8.6) (2019-11-11)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.8.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.8.4...v5.8.5) (2019-11-11)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.8.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.21...v5.8.0) (2019-11-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.21](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.20...v5.7.21) (2019-11-08)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.20](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.19...v5.7.20) (2019-11-07)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.19](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.18...v5.7.19) (2019-11-07)

### Bug Fixes

* compose absolute url properly ([17b55ca](https://github.com/microlinkhq/metascraper-logo-favicon/commit/17b55cabf06f95f1aef9bce305cafba623b811e8))

## [5.7.17](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.16...v5.7.17) (2019-10-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.14](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.13...v5.7.14) (2019-10-24)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.5...v5.7.6) (2019-09-29)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.4...v5.7.5) (2019-09-23)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.3...v5.7.4) (2019-09-13)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.7.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.7.2...v5.7.3) (2019-09-13)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.7.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.8...v5.7.0) (2019-09-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.5...v5.6.6) (2019-08-22)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.4...v5.6.5) (2019-08-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.3...v5.6.4) (2019-08-01)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.2...v5.6.3) (2019-07-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.1...v5.6.2) (2019-07-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.6.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.6.0...v5.6.1) (2019-07-10)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.6.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.5.4...v5.6.0) (2019-07-10)

### Features

* add test function to rules bundle ([#189](https://github.com/microlinkhq/metascraper-logo-favicon/issues/189)) ([7c209e9](https://github.com/microlinkhq/metascraper-logo-favicon/commit/7c209e9)), closes [#184](https://github.com/microlinkhq/metascraper-logo-favicon/issues/184)

## [5.5.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.5.3...v5.5.4) (2019-07-04)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.5.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.7...v5.5.0) (2019-06-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.7](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.6...v5.4.7) (2019-06-20)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.6](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.5...v5.4.6) (2019-06-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.4...v5.4.5) (2019-06-19)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.3](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.2...v5.4.3) (2019-06-12)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.1...v5.4.2) (2019-06-05)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.4.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.4.0...v5.4.1) (2019-06-05)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.3.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.3.3...v5.3.4) (2019-05-30)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.2.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.2.3...v5.2.4) (2019-05-07)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.1.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.0.2...v5.1.0) (2019-04-03)

**Note:** Version bump only for package metascraper-logo-favicon

## [5.0.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.0.1...v5.0.2) (2019-03-31)

### Bug Fixes

* ensure external requests has early timeout ([#162](https://github.com/microlinkhq/metascraper-logo-favicon/issues/162)) ([f7a7816](https://github.com/microlinkhq/metascraper-logo-favicon/commit/f7a7816))

## [5.0.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v5.0.0...v5.0.1) (2019-03-17)

**Note:** Version bump only for package metascraper-logo-favicon

# [5.0.0](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v4.10.3...v5.0.0) (2019-03-17)

**Note:** Version bump only for package metascraper-logo-favicon

## [4.10.2](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v4.10.1...v4.10.2) (2019-03-16)

**Note:** Version bump only for package metascraper-logo-favicon

## [4.10.1](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v4.10.0...v4.10.1) (2019-01-25)

**Note:** Version bump only for package metascraper-logo-favicon

## [4.8.5](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v4.8.4...v4.8.5) (2018-12-25)

**Note:** Version bump only for package metascraper-logo-favicon

## [4.8.4](https://github.com/microlinkhq/metascraper-logo-favicon/compare/v4.8.3...v4.8.4) (2018-12-16)

### Bug Fixes

* avoid use generic publisher ([#141](https://github.com/microlinkhq/metascraper-logo-favicon/issues/141)) ([c13f833](https://github.com/microlinkhq/metascraper-logo-favicon/commit/c13f833))
