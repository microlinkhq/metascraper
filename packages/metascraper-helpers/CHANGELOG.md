# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.15](https://github.com/microlinkhq/metascraper/compare/v7.0.14...v7.0.15) (2026-12-31)

### Bug Fixes

* **helpers:** keep commas in data URI payloads in url() ([#995](https://github.com/microlinkhq/metascraper/issues/995)) ([e253359](https://github.com/microlinkhq/metascraper/commit/e2533598e4f9f89a0d6db0e7c291dac7cf49c32c))

## [7.0.14](https://github.com/microlinkhq/metascraper/compare/v7.0.13...v7.0.14) (2026-12-31)

### Bug Fixes

* **helpers:** read three-letter language codes that have a region ([#1001](https://github.com/microlinkhq/metascraper/issues/1001)) ([13cd11a](https://github.com/microlinkhq/metascraper/commit/13cd11a99761acc436f93d59ac863f3db7ecbcea))

## [7.0.13](https://github.com/microlinkhq/metascraper/compare/v7.0.12...v7.0.13) (2026-12-30)

### Bug Fixes

* **helpers:** declare got for its tests, and lint pull requests ([#1000](https://github.com/microlinkhq/metascraper/issues/1000)) ([212c924](https://github.com/microlinkhq/metascraper/commit/212c924f66f98917d5cea2c35fbb39a3af4c7938)), references [#999](https://github.com/microlinkhq/metascraper/issues/999)
* refuse private addresses in the requests a page can name ([#999](https://github.com/microlinkhq/metascraper/issues/999)) ([490b690](https://github.com/microlinkhq/metascraper/commit/490b6907c59991f7015d445c72a8af4bc6379f43))

## [7.0.10](https://github.com/microlinkhq/metascraper/compare/v7.0.9...v7.0.10) (2026-12-30)

### Bug Fixes

* **helpers:** read dates correctly with chrono-node 2.10.4 ([#997](https://github.com/microlinkhq/metascraper/issues/997)) ([4090450](https://github.com/microlinkhq/metascraper/commit/4090450ff4778e9319ab24766a70abf7cdc6f0a1))

## [7.0.9](https://github.com/microlinkhq/metascraper/compare/v7.0.8...v7.0.9) (2026-12-28)

### Bug Fixes

* **helpers:** keep shared JSON-LD fields ahead of later [@graph](https://github.com/graph) items with integer keys ([#993](https://github.com/microlinkhq/metascraper/issues/993)) ([eb4652b](https://github.com/microlinkhq/metascraper/commit/eb4652b6f1585929719f15e58714ec3768a0c178))

## [7.0.8](https://github.com/microlinkhq/metascraper/compare/v7.0.7...v7.0.8) (2026-12-28)

### Bug Fixes

* **helpers:** keep shared JSON-LD fields ahead of later [@graph](https://github.com/graph) items ([#992](https://github.com/microlinkhq/metascraper/issues/992)) ([c692cba](https://github.com/microlinkhq/metascraper/commit/c692cba34272dc8fc566d738da66beda2794ffd0))

## [7.0.7](https://github.com/microlinkhq/metascraper/compare/v7.0.6...v7.0.7) (2026-12-28)

### Performance Improvements

* search the document once for its meta and itemprop tags ([#989](https://github.com/microlinkhq/metascraper/issues/989)) ([f988758](https://github.com/microlinkhq/metascraper/commit/f988758d850d01c002d7c9bc6df61725f3bbd386))

## [7.0.6](https://github.com/microlinkhq/metascraper/compare/v7.0.5...v7.0.6) (2026-12-28)

**Note:** Version bump only for package @metascraper/helpers

## [7.0.5](https://github.com/microlinkhq/metascraper/compare/v7.0.4...v7.0.5) (2026-12-28)

**Note:** Version bump only for package @metascraper/helpers

## [7.0.4](https://github.com/microlinkhq/metascraper/compare/v7.0.3...v7.0.4) (2026-12-27)

### Bug Fixes

* **metascraper:** look rules up by own property ([#988](https://github.com/microlinkhq/metascraper/issues/988)) ([ba9ef27](https://github.com/microlinkhq/metascraper/commit/ba9ef27e7613e7da197c8be7f02a2bf548c94a80))

## [7.0.3](https://github.com/microlinkhq/metascraper/compare/v7.0.2...v7.0.3) (2026-12-27)

### Bug Fixes

* **helpers:** read the day of dates like "6. August 2009" ([#986](https://github.com/microlinkhq/metascraper/issues/986)) ([54a348d](https://github.com/microlinkhq/metascraper/commit/54a348d0deb4afa9e1b9b3873e4a0d033f47a90b))

## [7.0.2](https://github.com/microlinkhq/metascraper/compare/v7.0.1...v7.0.2) (2026-12-27)

**Note:** Version bump only for package @metascraper/helpers

## [7.0.1](https://github.com/microlinkhq/metascraper/compare/v7.0.0...v7.0.1) (2026-12-26)

### Bug Fixes

* **helpers:** don't read a time without a date as today ([#984](https://github.com/microlinkhq/metascraper/issues/984)) ([a6e1e6d](https://github.com/microlinkhq/metascraper/commit/a6e1e6dedb2232defd9a575f1a0db1259300b805))

# [7.0.0](https://github.com/microlinkhq/metascraper/compare/v6.0.12...v7.0.0) (2026-12-25)

**Note:** Version bump only for package @metascraper/helpers

## [6.0.11](https://github.com/microlinkhq/metascraper/compare/v6.0.10...v6.0.11) (2026-12-22)

### Bug Fixes

* **helpers:** accept audio/mpeg, audio/mp4 and audio/webm in audio meta tags ([#983](https://github.com/microlinkhq/metascraper/issues/983)) ([cd1a79a](https://github.com/microlinkhq/metascraper/commit/cd1a79af7824c471566dbe5ec239e95b904a9fd3)), closes [#982](https://github.com/microlinkhq/metascraper/issues/982)

## [6.0.10](https://github.com/microlinkhq/metascraper/compare/v6.0.9...v6.0.10) (2026-12-22)

**Note:** Version bump only for package @metascraper/helpers

## [6.0.9](https://github.com/microlinkhq/metascraper/compare/v6.0.8...v6.0.9) (2026-12-19)

### Bug Fixes

* **helpers:** treat a stringified undefined or null as no URL ([#977](https://github.com/microlinkhq/metascraper/issues/977)) ([68fa6f5](https://github.com/microlinkhq/metascraper/commit/68fa6f509f894a6629ae4782db42332c7b79b621))

## [6.0.7](https://github.com/microlinkhq/metascraper/compare/v6.0.6...v6.0.7) (2026-12-12)

### Bug Fixes

* **iframe:** resolve twitter:player against the page and escape its attributes ([#952](https://github.com/microlinkhq/metascraper/issues/952)) ([5e4741e](https://github.com/microlinkhq/metascraper/commit/5e4741e2238935464c093286060c492495f76398))

## [6.0.4](https://github.com/microlinkhq/metascraper/compare/v6.0.3...v6.0.4) (2026-12-10)

**Note:** Version bump only for package @metascraper/helpers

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

**Note:** Version bump only for package @metascraper/helpers

# [5.61.0](https://github.com/microlinkhq/metascraper/compare/v5.60.13...v5.61.0) (2026-12-10)

### Features

* **video:** opt out of HLS playlists as video ([#938](https://github.com/microlinkhq/metascraper/issues/938)) ([ad951e7](https://github.com/microlinkhq/metascraper/commit/ad951e72404c0d2a5d07b15e77a62ef09635d4b7))

## [5.60.7](https://github.com/microlinkhq/metascraper/compare/v5.60.6...v5.60.7) (2026-12-09)

### Bug Fixes

* **video,audio:** accept a sync getIframe ([#944](https://github.com/microlinkhq/metascraper/issues/944)) ([42360ae](https://github.com/microlinkhq/metascraper/commit/42360ae4c92bcdace4301189ea070b80e8b8f113)), closes [#928](https://github.com/microlinkhq/metascraper/issues/928)

## [5.60.4](https://github.com/microlinkhq/metascraper/compare/v5.60.3...v5.60.4) (2026-12-09)

### Bug Fixes

* **helpers:** give loadIframe a deadline the worker cannot block ([#941](https://github.com/microlinkhq/metascraper/issues/941)) ([07d5684](https://github.com/microlinkhq/metascraper/commit/07d5684152c8c71e24f63587839610cd3c0a788a)), closes [#925](https://github.com/microlinkhq/metascraper/issues/925)

## [5.60.3](https://github.com/microlinkhq/metascraper/compare/v5.60.2...v5.60.3) (2026-12-09)

### Bug Fixes

* **helpers:** bound the parseUrl cache ([#940](https://github.com/microlinkhq/metascraper/issues/940)) ([c5fac04](https://github.com/microlinkhq/metascraper/commit/c5fac042ecd40907f14692b2f39ef038dc39be05)), closes [#924](https://github.com/microlinkhq/metascraper/issues/924)

## [5.60.2](https://github.com/microlinkhq/metascraper/compare/v5.60.1...v5.60.2) (2026-12-09)

### Bug Fixes

* **helpers:** read padded language codes in lang() ([#939](https://github.com/microlinkhq/metascraper/issues/939)) ([a3b0bae](https://github.com/microlinkhq/metascraper/commit/a3b0bae10a6b96d1cc0b270bff65011ffc32bc81)), closes [#923](https://github.com/microlinkhq/metascraper/issues/923)

## [5.60.1](https://github.com/microlinkhq/metascraper/compare/v5.60.0...v5.60.1) (2026-12-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.59.7](https://github.com/microlinkhq/metascraper/compare/v5.59.6...v5.59.7) (2026-12-09)

### Bug Fixes

* **helpers:** reject javascript: URIs in url() ([#914](https://github.com/microlinkhq/metascraper/issues/914)) ([0c94203](https://github.com/microlinkhq/metascraper/commit/0c94203a8f06be9609813fd294e9bf70b9d0dcdb))

## [5.59.6](https://github.com/microlinkhq/metascraper/compare/v5.59.5...v5.59.6) (2026-12-09)

### Bug Fixes

* **helpers:** find URLs in linear time in getUrls() ([#917](https://github.com/microlinkhq/metascraper/issues/917)) ([7c5c3a0](https://github.com/microlinkhq/metascraper/commit/7c5c3a036bf0c4a5c870b8123a6f3a5ed6b81f1f)), closes [#906](https://github.com/microlinkhq/metascraper/issues/906)

## [5.59.5](https://github.com/microlinkhq/metascraper/compare/v5.59.4...v5.59.5) (2026-12-09)

### Bug Fixes

* **helpers:** read long date lines in bounded chrono windows ([#915](https://github.com/microlinkhq/metascraper/issues/915)) ([456664c](https://github.com/microlinkhq/metascraper/commit/456664c7516ddaeed8fdc1c5a836e9bf7dd3360a))

## [5.59.4](https://github.com/microlinkhq/metascraper/compare/v5.59.3...v5.59.4) (2026-12-09)

### Bug Fixes

* **helpers:** make title() and description() linear through smartquotes ([#918](https://github.com/microlinkhq/metascraper/issues/918)) ([ffb700f](https://github.com/microlinkhq/metascraper/commit/ffb700f4987a9e92691155e743fd3e0e1974d094)), closes [#908](https://github.com/microlinkhq/metascraper/issues/908), references [#908](https://github.com/microlinkhq/metascraper/issues/908)

## [5.59.3](https://github.com/microlinkhq/metascraper/compare/v5.59.2...v5.59.3) (2026-12-06)

### Bug Fixes

* **helpers:** avoid quadratic backtracking in description() ([#911](https://github.com/microlinkhq/metascraper/issues/911)) ([63c74bc](https://github.com/microlinkhq/metascraper/commit/63c74bc84fd280e2d0489fbe0c6b29a244010163))

## [5.58.13](https://github.com/microlinkhq/metascraper/compare/v5.58.12...v5.58.13) (2026-12-05)

### Bug Fixes

* **helpers:** validate URLs and read extensions in linear time ([#907](https://github.com/microlinkhq/metascraper/issues/907)) ([7088baa](https://github.com/microlinkhq/metascraper/commit/7088baaa622562f575b9420b6599ab7eb89d308d)), closes [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904)

## [5.58.11](https://github.com/microlinkhq/metascraper/compare/v5.58.10...v5.58.11) (2026-11-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.58.10](https://github.com/microlinkhq/metascraper/compare/v5.58.9...v5.58.10) (2026-11-26)

**Note:** Version bump only for package @metascraper/helpers

## [5.58.7](https://github.com/microlinkhq/metascraper/compare/v5.58.6...v5.58.7) (2026-11-15)

**Note:** Version bump only for package @metascraper/helpers

## [5.58.4](https://github.com/microlinkhq/metascraper/compare/v5.58.3...v5.58.4) (2026-10-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.56.2](https://github.com/microlinkhq/metascraper/compare/v5.56.1...v5.56.2) (2026-08-17)

**Note:** Version bump only for package @metascraper/helpers

## [5.55.2](https://github.com/microlinkhq/metascraper/compare/v5.55.1...v5.55.2) (2026-08-13)

### Bug Fixes

* **helpers:** keep CGI + in query strings ([#872](https://github.com/microlinkhq/metascraper/issues/872)) ([4743562](https://github.com/microlinkhq/metascraper/commit/474356207e70c989654a1e2c4da7af025daf7a3f))

# [5.55.0](https://github.com/microlinkhq/metascraper/compare/v5.54.1...v5.55.0) (2026-08-09)

### Features

* **helpers:** pass propName to validate ([#868](https://github.com/microlinkhq/metascraper/issues/868)) ([8e0a75f](https://github.com/microlinkhq/metascraper/commit/8e0a75f9d0ae5896ecae7776c5ca00ca87d954d2))

## [5.54.1](https://github.com/microlinkhq/metascraper/compare/v5.54.0...v5.54.1) (2026-08-07)

**Note:** Version bump only for package @metascraper/helpers

# [5.54.0](https://github.com/microlinkhq/metascraper/compare/v5.53.1...v5.54.0) (2026-08-07)

### Features

* **helpers:** add rule-level validate (like test) ([#866](https://github.com/microlinkhq/metascraper/issues/866)) ([d40856b](https://github.com/microlinkhq/metascraper/commit/d40856b05ee271baa0322288da7d9c8f0ce68177))

# [5.53.0](https://github.com/microlinkhq/metascraper/compare/v5.52.1...v5.53.0) (2026-07-30)

### Features

* **helpers:** read the declared protocol instead of resolving it ([#864](https://github.com/microlinkhq/metascraper/issues/864)) ([2d72298](https://github.com/microlinkhq/metascraper/commit/2d72298eda16e72cc46c32ce2f6a0d4f30e88655))

# [5.52.0](https://github.com/microlinkhq/metascraper/compare/v5.51.2...v5.52.0) (2026-07-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.51.1](https://github.com/microlinkhq/metascraper/compare/v5.51.0...v5.51.1) (2026-06-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.50.6](https://github.com/microlinkhq/metascraper/compare/v5.50.5...v5.50.6) (2026-06-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.50.5](https://github.com/microlinkhq/metascraper/compare/v5.50.4...v5.50.5) (2026-06-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.50.1](https://github.com/microlinkhq/metascraper/compare/v5.50.0...v5.50.1) (2026-04-14)

### Bug Fixes

* **security:** bump lodash from ~4.17.23 to ~4.18.0 ([#833](https://github.com/microlinkhq/metascraper/issues/833)) ([e89d9d3](https://github.com/microlinkhq/metascraper/commit/e89d9d3f0bfdebd76aba8cb5561b146152872cfb)), closes [#832](https://github.com/microlinkhq/metascraper/issues/832)

# [5.50.0](https://github.com/microlinkhq/metascraper/compare/v5.49.25...v5.50.0) (2026-03-20)

### Features

* defuddle ([#829](https://github.com/microlinkhq/metascraper/issues/829)) ([eb5b8eb](https://github.com/microlinkhq/metascraper/commit/eb5b8eb4e83d1e6f9cbc03a48b16c0e90a4fa686))

## [5.49.25](https://github.com/microlinkhq/metascraper/compare/v5.49.24...v5.49.25) (2026-03-07)

### Bug Fixes

* **helpers:** terminate iframe workers after settle ([#809](https://github.com/microlinkhq/metascraper/issues/809)) ([c7317ac](https://github.com/microlinkhq/metascraper/commit/c7317ac628c3112dc7bda259de815f9d651b2f6c))

### Performance Improvements

* **helpers:** use reference-only html dom memoization ([#816](https://github.com/microlinkhq/metascraper/issues/816)) ([bb90b1c](https://github.com/microlinkhq/metascraper/commit/bb90b1cbb1a0470c61611539d339e952a6018690))

## [5.49.24](https://github.com/microlinkhq/metascraper/compare/v5.49.23...v5.49.24) (2026-02-17)

### Bug Fixes

* **jsonld:** respect root nodes ([#799](https://github.com/microlinkhq/metascraper/issues/799)) ([b60173a](https://github.com/microlinkhq/metascraper/commit/b60173aa1e06966ac08b16d52c1ed4ae82bc7f33))

## [5.49.23](https://github.com/microlinkhq/metascraper/compare/v5.49.22...v5.49.23) (2026-02-17)

### Bug Fixes

* **helpers:** [@graph](https://github.com/graph) must be an array ([#798](https://github.com/microlinkhq/metascraper/issues/798)) ([9d58749](https://github.com/microlinkhq/metascraper/commit/9d587491ca9073f653d2bdb0eeb3fab241fe2041))

## [5.49.21](https://github.com/microlinkhq/metascraper/compare/v5.49.20...v5.49.21) (2026-01-27)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.19](https://github.com/microlinkhq/metascraper/compare/v5.49.18...v5.49.19) (2026-01-24)

### Bug Fixes

* declare missing dependency ([#791](https://github.com/microlinkhq/metascraper/issues/791)) ([e26330c](https://github.com/microlinkhq/metascraper/commit/e26330ca038c6c848d97a5c5cce664933af62316)), closes [#790](https://github.com/microlinkhq/metascraper/issues/790)

## [5.49.17](https://github.com/microlinkhq/metascraper/compare/v5.49.16...v5.49.17) (2026-01-22)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.16](https://github.com/microlinkhq/metascraper/compare/v5.49.15...v5.49.16) (2026-01-22)

### Bug Fixes

* **helpers:** handle invalid data uris ([#788](https://github.com/microlinkhq/metascraper/issues/788)) ([ccad74d](https://github.com/microlinkhq/metascraper/commit/ccad74db0ab4013e8c37dd2eec5ce02218f75b47))

## [5.49.15](https://github.com/microlinkhq/metascraper/compare/v5.49.14...v5.49.15) (2025-12-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.12](https://github.com/microlinkhq/metascraper/compare/v5.49.11...v5.49.12) (2025-12-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.7](https://github.com/microlinkhq/metascraper/compare/v5.49.6...v5.49.7) (2025-12-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.5](https://github.com/microlinkhq/metascraper/compare/v5.49.4...v5.49.5) (2025-10-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.2](https://github.com/microlinkhq/metascraper/compare/v5.49.1...v5.49.2) (2025-09-06)

**Note:** Version bump only for package @metascraper/helpers

## [5.49.1](https://github.com/microlinkhq/metascraper/compare/v5.49.0...v5.49.1) (2025-06-28)

**Note:** Version bump only for package @metascraper/helpers

## [5.47.2](https://github.com/microlinkhq/metascraper/compare/v5.47.1...v5.47.2) (2025-06-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.47.1](https://github.com/microlinkhq/metascraper/compare/v5.47.0...v5.47.1) (2025-06-06)

**Note:** Version bump only for package @metascraper/helpers

## [5.46.18](https://github.com/microlinkhq/metascraper/compare/v5.46.17...v5.46.18) (2025-05-25)

**Note:** Version bump only for package @metascraper/helpers

## [5.46.17](https://github.com/microlinkhq/metascraper/compare/v5.46.16...v5.46.17) (2025-05-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.46.15](https://github.com/microlinkhq/metascraper/compare/v5.46.14...v5.46.15) (2025-05-11)

### Bug Fixes

* **helpers:** publish folder ([7cd9469](https://github.com/microlinkhq/metascraper/commit/7cd9469c3c8ee8c1a2c1d968b7381f472a513f17))

## [5.46.14](https://github.com/microlinkhq/metascraper/compare/v5.46.13...v5.46.14) (2025-05-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.46.11](https://github.com/microlinkhq/metascraper/compare/v5.46.10...v5.46.11) (2025-04-04)

**Note:** Version bump only for package @metascraper/helpers

## [5.46.10](https://github.com/microlinkhq/metascraper/compare/v5.46.9...v5.46.10) (2025-04-03)

### Bug Fixes

* **helpers:** is-uri take ride of whitespaces ([1c058b6](https://github.com/microlinkhq/metascraper/commit/1c058b65009555ad9a11b6c48e63f3c190faa044))
* typo ([cb2d6f6](https://github.com/microlinkhq/metascraper/commit/cb2d6f67ed300ef0f78f52e888ab2c954b991284))

## [5.46.5](https://github.com/microlinkhq/metascraper/compare/v5.46.4...v5.46.5) (2025-01-19)

### Performance Improvements

* **helpers:** remove isMediaUrl memoize ([91b1fe6](https://github.com/microlinkhq/metascraper/commit/91b1fe6f2d9c8932d162dfd0d650cd69be8625d7))

## [5.46.4](https://github.com/microlinkhq/metascraper/compare/v5.46.3...v5.46.4) (2025-01-19)

### Bug Fixes

* **helpers:** add missing memoize.EqualityFirstArgument ([d350837](https://github.com/microlinkhq/metascraper/commit/d3508376409dc80f280b8489fb4f16ba0015b30a))

## [5.46.1](https://github.com/microlinkhq/metascraper/compare/v5.46.0...v5.46.1) (2025-01-13)

### Bug Fixes

* add missing dependency ([c044771](https://github.com/microlinkhq/metascraper/commit/c0447715e3b57db39adfeb541558bb22ec4851d3))

# [5.46.0-beta.0](https://github.com/microlinkhq/metascraper/compare/v5.45.29...v5.46.0-beta.0) (2025-01-10)

### Features

* add profiling support ([9370e3c](https://github.com/microlinkhq/metascraper/commit/9370e3cdde056e86dcc2d189b3b22dd01a310372))

## [5.45.28](https://github.com/microlinkhq/metascraper/compare/v5.45.27...v5.45.28) (2025-01-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.25](https://github.com/microlinkhq/metascraper/compare/v5.45.24...v5.45.25) (2024-10-18)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.22](https://github.com/microlinkhq/metascraper/compare/v5.45.21...v5.45.22) (2024-07-25)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.10](https://github.com/microlinkhq/metascraper/compare/v5.45.9...v5.45.10) (2024-06-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.9](https://github.com/microlinkhq/metascraper/compare/v5.45.8...v5.45.9) (2024-05-28)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.7](https://github.com/microlinkhq/metascraper/compare/v5.45.6...v5.45.7) (2024-05-20)

**Note:** Version bump only for package @metascraper/helpers

## [5.45.6](https://github.com/microlinkhq/metascraper/compare/v5.45.5...v5.45.6) (2024-05-19)

**Note:** Version bump only for package @metascraper/helpers

# [5.45.0](https://github.com/microlinkhq/metascraper/compare/v5.44.0...v5.45.0) (2024-02-25)

**Note:** Version bump only for package @metascraper/helpers

# [5.44.0](https://github.com/microlinkhq/metascraper/compare/v5.43.7...v5.44.0) (2024-02-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.43.7](https://github.com/microlinkhq/metascraper/compare/v5.43.6...v5.43.7) (2024-02-10)

### Bug Fixes

* **logo:** avoid data uri with no length ([e4f7eed](https://github.com/microlinkhq/metascraper/commit/e4f7eed5b6ab34ea02d075241ebf16ed4823256a))

## [5.43.4](https://github.com/microlinkhq/metascraper/compare/v5.43.3...v5.43.4) (2024-01-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.43.3](https://github.com/microlinkhq/metascraper/compare/v5.43.2...v5.43.3) (2024-01-17)

### Performance Improvements

* memoize isMediaUrl ([#688](https://github.com/microlinkhq/metascraper/issues/688)) ([7f577b9](https://github.com/microlinkhq/metascraper/commit/7f577b9afb46c1938e68e14d316ec6fc3c68b14a))

## [5.43.1](https://github.com/microlinkhq/metascraper/compare/v5.43.0...v5.43.1) (2024-01-02)

**Note:** Version bump only for package @metascraper/helpers

# [5.43.0](https://github.com/microlinkhq/metascraper/compare/v5.42.6...v5.43.0) (2023-12-30)

### Features

* **video:** improve iframe detection ([#683](https://github.com/microlinkhq/metascraper/issues/683)) ([49a37e5](https://github.com/microlinkhq/metascraper/commit/49a37e551f0c6aa36d746906dfdd45559f103f11))

## [5.42.5](https://github.com/microlinkhq/metascraper/compare/v5.42.4...v5.42.5) (2023-12-20)

**Note:** Version bump only for package @metascraper/helpers

# [5.40.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.40.0) (2023-12-06)

### Features

* **description:** don't truncate by default ([#668](https://github.com/microlinkhq/metascraper/issues/668)) ([383d1b3](https://github.com/microlinkhq/metascraper/commit/383d1b3b2437470d8ac54877b782a1fbcb8cea13))
* **media-provider:** stream support ([#671](https://github.com/microlinkhq/metascraper/issues/671)) ([fec73f8](https://github.com/microlinkhq/metascraper/commit/fec73f80af0541ba00ecaafecd03e823c79856fc))

# [5.39.0](https://github.com/microlinkhq/metascraper/compare/v5.38.0...v5.39.0) (2023-11-23)

### Features

* **description:** don't truncate by default ([#668](https://github.com/microlinkhq/metascraper/issues/668)) ([383d1b3](https://github.com/microlinkhq/metascraper/commit/383d1b3b2437470d8ac54877b782a1fbcb8cea13))

# [5.38.0](https://github.com/microlinkhq/metascraper/compare/v5.37.2...v5.38.0) (2023-11-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.37.1](https://github.com/microlinkhq/metascraper/compare/v5.37.0...v5.37.1) (2023-09-18)

### Bug Fixes

* **audio:** don't consider iframe referencing itself ([#663](https://github.com/microlinkhq/metascraper/issues/663)) ([134ec60](https://github.com/microlinkhq/metascraper/commit/134ec60adb29d415f4156059d8f576ce4294a9ab))

# [5.36.0](https://github.com/microlinkhq/metascraper/compare/v5.35.2...v5.36.0) (2023-08-16)

### Features

* be possible to skip re2 ([#656](https://github.com/microlinkhq/metascraper/issues/656)) ([7dd62e7](https://github.com/microlinkhq/metascraper/commit/7dd62e7e5343fb8a52b8908529f83803a4b71088))

## [5.35.2](https://github.com/microlinkhq/metascraper/compare/v5.35.1...v5.35.2) (2023-08-15)

### Bug Fixes

* **audio,video:** load twitter:player as iframe ([#655](https://github.com/microlinkhq/metascraper/issues/655)) ([1bda60a](https://github.com/microlinkhq/metascraper/commit/1bda60a8920e1d9ec6d287843b3ea243feae962e))

## [5.35.1](https://github.com/microlinkhq/metascraper/compare/v5.35.0...v5.35.1) (2023-08-10)

### Bug Fixes

* use node16 or above ([#653](https://github.com/microlinkhq/metascraper/issues/653)) ([a1ad033](https://github.com/microlinkhq/metascraper/commit/a1ad0332cc74164f40ea7e39a76e811bcfb51c7a))

# [5.35.0](https://github.com/microlinkhq/metascraper/compare/v5.34.10...v5.35.0) (2023-08-09)

### Features

* **helpers:** infer audio/video from content type ([#651](https://github.com/microlinkhq/metascraper/issues/651)) ([d6eed13](https://github.com/microlinkhq/metascraper/commit/d6eed1331a56794b7a38ee94b5c68b32b0b12deb))

## [5.34.10](https://github.com/microlinkhq/metascraper/compare/v5.34.9...v5.34.10) (2023-07-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.9](https://github.com/microlinkhq/metascraper/compare/v5.34.8...v5.34.9) (2023-07-17)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.7](https://github.com/microlinkhq/metascraper/compare/v5.34.6...v5.34.7) (2023-05-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.6](https://github.com/microlinkhq/metascraper/compare/v5.34.5...v5.34.6) (2023-05-26)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.4](https://github.com/microlinkhq/metascraper/compare/v5.34.3...v5.34.4) (2023-05-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.3](https://github.com/microlinkhq/metascraper/compare/v5.34.2...v5.34.3) (2023-04-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.2](https://github.com/microlinkhq/metascraper/compare/v5.34.1...v5.34.2) (2023-04-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.34.1](https://github.com/microlinkhq/metascraper/compare/v5.34.0...v5.34.1) (2023-03-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.33.7](https://github.com/microlinkhq/metascraper/compare/v5.33.6...v5.33.7) (2023-01-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.33.5](https://github.com/microlinkhq/metascraper/compare/v5.33.4...v5.33.5) (2023-01-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.33.4](https://github.com/microlinkhq/metascraper/compare/v5.33.3...v5.33.4) (2023-01-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.33.3](https://github.com/microlinkhq/metascraper/compare/v5.33.2...v5.33.3) (2023-01-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.32.4](https://github.com/microlinkhq/metascraper/compare/v5.32.3...v5.32.4) (2022-12-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.32.3](https://github.com/microlinkhq/metascraper/compare/v5.32.2...v5.32.3) (2022-12-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.32.1](https://github.com/microlinkhq/metascraper/compare/v5.32.0...v5.32.1) (2022-11-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.31.3](https://github.com/microlinkhq/metascraper/compare/v5.31.2...v5.31.3) (2022-11-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.31.2](https://github.com/microlinkhq/metascraper/compare/v5.31.1...v5.31.2) (2022-11-11)

### Performance Improvements

* avoid spread for initialization ([#592](https://github.com/microlinkhq/metascraper/issues/592)) ([0691a6d](https://github.com/microlinkhq/metascraper/commit/0691a6da881be2967493a843b61bad18c3d376b2))
* unify tldts ([#596](https://github.com/microlinkhq/metascraper/issues/596)) ([00a0633](https://github.com/microlinkhq/metascraper/commit/00a0633851bd87b1dcf27c0f0795cb85457eb409))

## [5.31.1](https://github.com/microlinkhq/metascraper/compare/v5.31.0...v5.31.1) (2022-09-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.30.4](https://github.com/microlinkhq/metascraper/compare/v5.30.3...v5.30.4) (2022-09-02)

**Note:** Version bump only for package @metascraper/helpers

## [5.30.3](https://github.com/microlinkhq/metascraper/compare/v5.30.2...v5.30.3) (2022-08-22)

**Note:** Version bump only for package @metascraper/helpers

## [5.30.2](https://github.com/microlinkhq/metascraper/compare/v5.30.1...v5.30.2) (2022-08-13)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.15](https://github.com/microlinkhq/metascraper/compare/v5.29.14...v5.29.15) (2022-07-09)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.14](https://github.com/microlinkhq/metascraper/compare/v5.29.13...v5.29.14) (2022-06-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.13](https://github.com/microlinkhq/metascraper/compare/v5.29.12...v5.29.13) (2022-06-29)

### Bug Fixes

* **helpers:** ensure image is a string ([#560](https://github.com/microlinkhq/metascraper/issues/560)) ([57e6df5](https://github.com/microlinkhq/metascraper/commit/57e6df5588977df2ebc73f37bd6fab4450ff9997))

## [5.29.11](https://github.com/microlinkhq/metascraper/compare/v5.29.10...v5.29.11) (2022-06-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.10](https://github.com/microlinkhq/metascraper/compare/v5.29.9...v5.29.10) (2022-06-18)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.7](https://github.com/microlinkhq/metascraper/compare/v5.29.6...v5.29.7) (2022-05-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.6](https://github.com/microlinkhq/metascraper/compare/v5.29.5...v5.29.6) (2022-05-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.5](https://github.com/microlinkhq/metascraper/compare/v5.29.4...v5.29.5) (2022-05-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.3](https://github.com/microlinkhq/metascraper/compare/v5.29.2...v5.29.3) (2022-04-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.29.1](https://github.com/microlinkhq/metascraper/compare/v5.29.0...v5.29.1) (2022-04-08)

**Note:** Version bump only for package @metascraper/helpers

# [5.29.0](https://github.com/microlinkhq/metascraper/compare/v5.28.9...v5.29.0) (2022-04-03)

### Features

* **helpers:** add JSON-LD [@graph](https://github.com/graph) support ([#527](https://github.com/microlinkhq/metascraper/issues/527)) ([7604210](https://github.com/microlinkhq/metascraper/commit/7604210a33aa131a709c43a7c366bb798bf954f2))

## [5.28.9](https://github.com/microlinkhq/metascraper/compare/v5.28.8...v5.28.9) (2022-04-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.28.2](https://github.com/microlinkhq/metascraper/compare/v5.28.1...v5.28.2) (2022-03-27)

**Note:** Version bump only for package @metascraper/helpers

# [5.26.0](https://github.com/microlinkhq/metascraper/compare/v5.25.8...v5.26.0) (2022-03-13)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.8](https://github.com/microlinkhq/metascraper/compare/v5.25.7...v5.25.8) (2022-02-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.7](https://github.com/microlinkhq/metascraper/compare/v5.25.6...v5.25.7) (2022-01-04)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.6](https://github.com/microlinkhq/metascraper/compare/v5.25.5...v5.25.6) (2021-12-28)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.5](https://github.com/microlinkhq/metascraper/compare/v5.25.4...v5.25.5) (2021-12-07)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.4](https://github.com/microlinkhq/metascraper/compare/v5.25.3...v5.25.4) (2021-12-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.2](https://github.com/microlinkhq/metascraper/compare/v5.25.1...v5.25.2) (2021-11-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.25.1](https://github.com/microlinkhq/metascraper/compare/v5.25.0...v5.25.1) (2021-11-15)

### Bug Fixes

* sort ([ad04568](https://github.com/microlinkhq/metascraper/commit/ad04568fcdae1e52bcecf09c00b7a4ba99b28f23))

# [5.25.0](https://github.com/microlinkhq/metascraper/compare/v5.24.9...v5.25.0) (2021-10-24)

### Features

* add `metascraper-manifest` package ([#465](https://github.com/microlinkhq/metascraper/issues/465)) ([40a6abb](https://github.com/microlinkhq/metascraper/commit/40a6abb02eb67225ef2daafa1d7cb60f16783210))

## [5.24.9](https://github.com/microlinkhq/metascraper/compare/v5.24.8...v5.24.9) (2021-10-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.24.8](https://github.com/microlinkhq/metascraper/compare/v5.24.7...v5.24.8) (2021-10-02)

**Note:** Version bump only for package @metascraper/helpers

## [5.24.7](https://github.com/microlinkhq/metascraper/compare/v5.24.6...v5.24.7) (2021-09-27)

**Note:** Version bump only for package @metascraper/helpers

## [5.24.6](https://github.com/microlinkhq/metascraper/compare/v5.24.5...v5.24.6) (2021-09-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.24.2](https://github.com/microlinkhq/metascraper/compare/v5.24.1...v5.24.2) (2021-08-16)

**Note:** Version bump only for package @metascraper/helpers

## [5.24.1](https://github.com/microlinkhq/metascraper/compare/v5.24.0...v5.24.1) (2021-08-09)

**Note:** Version bump only for package @metascraper/helpers

# [5.24.0](https://github.com/microlinkhq/metascraper/compare/v5.23.3...v5.24.0) (2021-08-02)

### Features

* avoid null ([#441](https://github.com/microlinkhq/metascraper/issues/441)) ([bc18f7e](https://github.com/microlinkhq/metascraper/commit/bc18f7e62499d5328843f589b772d5d0c4d767be))

## [5.23.3](https://github.com/microlinkhq/metascraper/compare/v5.23.2...v5.23.3) (2021-08-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.23.2](https://github.com/microlinkhq/metascraper/compare/v5.23.1...v5.23.2) (2021-08-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.23.1](https://github.com/microlinkhq/metascraper/compare/v5.23.0...v5.23.1) (2021-07-27)

### Bug Fixes

* pass titleize options ([a13bde5](https://github.com/microlinkhq/metascraper/commit/a13bde5434cf37fc99c1a8dc86acbe8c97fae5dc))

# [5.23.0](https://github.com/microlinkhq/metascraper/compare/v5.22.11...v5.23.0) (2021-07-26)

### Features

* **helper:** add number validator ([#435](https://github.com/microlinkhq/metascraper/issues/435)) ([5b0e6ba](https://github.com/microlinkhq/metascraper/commit/5b0e6bad6a82dc118768d8986c05dbf6544cef1d))

## [5.22.11](https://github.com/microlinkhq/metascraper/compare/v5.22.10...v5.22.11) (2021-07-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.9](https://github.com/microlinkhq/metascraper/compare/v5.22.8...v5.22.9) (2021-07-11)

### Bug Fixes

* memoize-one ESM ([309633f](https://github.com/microlinkhq/metascraper/commit/309633fc33b1e025d3bc5c4c5503735d057885db)), closes [#432](https://github.com/microlinkhq/metascraper/issues/432)

## [5.22.8](https://github.com/microlinkhq/metascraper/compare/v5.22.7...v5.22.8) (2021-07-10)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.7](https://github.com/microlinkhq/metascraper/compare/v5.22.6...v5.22.7) (2021-07-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.5](https://github.com/microlinkhq/metascraper/compare/v5.22.4...v5.22.5) (2021-06-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.4](https://github.com/microlinkhq/metascraper/compare/v5.22.3...v5.22.4) (2021-06-27)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.2](https://github.com/microlinkhq/metascraper/compare/v5.22.1...v5.22.2) (2021-06-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.22.1](https://github.com/microlinkhq/metascraper/compare/v5.22.0...v5.22.1) (2021-06-09)

**Note:** Version bump only for package @metascraper/helpers

# [5.22.0](https://github.com/microlinkhq/metascraper/compare/v5.21.10...v5.22.0) (2021-05-31)

### Bug Fixes

* getAuthor default options ([1ffc1d4](https://github.com/microlinkhq/metascraper/commit/1ffc1d40168fb3ae063fb441127b2b3ffc269bb9))
* pass author helper options ([5b8faf9](https://github.com/microlinkhq/metascraper/commit/5b8faf9c763ea52cad3e3994641b25d49af1640f))

## [5.21.10](https://github.com/microlinkhq/metascraper/compare/v5.21.9...v5.21.10) (2021-05-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.9](https://github.com/microlinkhq/metascraper/compare/v5.21.8...v5.21.9) (2021-05-21)

### Bug Fixes

* **author:** be sure byline rule is not a date ([#410](https://github.com/microlinkhq/metascraper/issues/410)) ([c8c035d](https://github.com/microlinkhq/metascraper/commit/c8c035d361508551bfe3637ac43bde69ad63371c)), closes [#408](https://github.com/microlinkhq/metascraper/issues/408)
* **helpers:** JSON+LD detects number pproperly ([#409](https://github.com/microlinkhq/metascraper/issues/409)) ([8f4a174](https://github.com/microlinkhq/metascraper/commit/8f4a17402acad2595208df355f3a0eec99ec2d24))

## [5.21.7](https://github.com/microlinkhq/metascraper/compare/v5.21.6...v5.21.7) (2021-04-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.6](https://github.com/microlinkhq/metascraper/compare/v5.21.5...v5.21.6) (2021-04-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.5](https://github.com/microlinkhq/metascraper/compare/v5.21.4...v5.21.5) (2021-04-05)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.4](https://github.com/microlinkhq/metascraper/compare/v5.21.3...v5.21.4) (2021-03-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.3](https://github.com/microlinkhq/metascraper/compare/v5.21.2...v5.21.3) (2021-03-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.21.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.21.1...v5.21.2) (2021-03-15)

**Note:** Version bump only for package @metascraper/helpers

# [5.21.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.20.0...v5.21.0) (2021-03-10)

### Features

* add twitter property support ([#385](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/385)) ([5201ede](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/5201edecf2f707562d960f9762f389cf7f15cbc5))

# [5.20.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.19.2...v5.20.0) (2021-03-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.18.12](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.11...v5.18.12) (2021-02-22)

### Bug Fixes

* ensure iframe is present ([b4c68c1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/b4c68c1c5d55e533f8d6bd33fd3f621a88f98021))

## [5.18.10](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.9...v5.18.10) (2021-02-22)

**Note:** Version bump only for package @metascraper/helpers

## [5.18.9](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.8...v5.18.9) (2021-02-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.18.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.5...v5.18.6) (2021-02-18)

**Note:** Version bump only for package @metascraper/helpers

## [5.18.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.4...v5.18.5) (2021-02-17)

### Bug Fixes

* handle normalize url error ([d15d765](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/d15d765d16d51e1f82cbcc4eeaf13f233bfdafd7))

## [5.18.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.3...v5.18.4) (2021-02-16)

**Note:** Version bump only for package @metascraper/helpers

## [5.18.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.1...v5.18.2) (2021-02-10)

### Bug Fixes

* ensure iframe src is absolute ([#367](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/367)) ([e1dfb17](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/e1dfb1726f7a20c62e5bbec0daef0bb718804a12))

## [5.18.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.18.0...v5.18.1) (2021-02-07)

**Note:** Version bump only for package @metascraper/helpers

# [5.18.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.17.0...v5.18.0) (2021-02-06)

**Note:** Version bump only for package @metascraper/helpers

## [5.16.16](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.15...v5.16.16) (2021-01-26)

### Bug Fixes

* ensure whitespace after by ([1aaa860](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/1aaa86010503403a704c89b1586f293dbc6bc0fe)), closes [#352](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/352)

## [5.16.15](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.14...v5.16.15) (2021-01-25)

**Note:** Version bump only for package @metascraper/helpers

## [5.16.14](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.13...v5.16.14) (2021-01-20)

### Bug Fixes

* add mpga audio extension ([#348](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/348)) ([087e2de](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/087e2de3c14c265658c0d8de0433b7b9a4da7571)), closes [#345](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/345)

## [5.16.13](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.12...v5.16.13) (2021-01-11)

### Bug Fixes

* **helpers:** safe way to get a WHATWG URL ([8c45f54](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/8c45f54cc28454ef69beb09e22a9ce75c92e6285))

## [5.16.11](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.10...v5.16.11) (2021-01-10)

### Bug Fixes

* **iframe:** ensure oembed url is absolute ([#342](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/342)) ([31d4a50](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/31d4a50a32f0663c809ac413423701f5b977e844))

## [5.16.9](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.8...v5.16.9) (2021-01-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.16.7](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.6...v5.16.7) (2021-01-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.16.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.5...v5.16.6) (2020-12-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.16.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.16.4...v5.16.5) (2020-12-29)

**Note:** Version bump only for package @metascraper/helpers

# [5.16.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.15.4...v5.16.0) (2020-12-22)

**Note:** Version bump only for package @metascraper/helpers

## [5.15.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.15.3...v5.15.4) (2020-12-17)

**Note:** Version bump only for package @metascraper/helpers

# [5.15.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.27...v5.15.0) (2020-12-03)

### Bug Fixes

* memoize resolver function ([#326](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/326)) ([b0ea8b8](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/b0ea8b80aa4c6dbabc1ad91776911ac21ebe94c7))

## [5.14.26](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.25...v5.14.26) (2020-11-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.22](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.21...v5.14.22) (2020-11-10)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.20](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.19...v5.14.20) (2020-11-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.18](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.17...v5.14.18) (2020-10-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.17](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.16...v5.14.17) (2020-10-14)

### Bug Fixes

* require old dependency ([c276529](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/c276529a537b59cc6f0bc9dbd8b27ba5c1d40c62)), closes [#317](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/317)

## [5.14.16](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.15...v5.14.16) (2020-10-13)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.15](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.14...v5.14.15) (2020-10-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.14](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.13...v5.14.14) (2020-09-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.12](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.11...v5.14.12) (2020-09-18)

### Bug Fixes

* ensure to accept urls with parens ([#308](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/308)) ([6f1a027](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/6f1a02788d5e169f0ea073593bf2597d69c7b791)), closes [#307](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/307)

## [5.14.7](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.6...v5.14.7) (2020-08-31)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.4...v5.14.5) (2020-08-25)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.3...v5.14.4) (2020-08-20)

### Bug Fixes

* Use url-regex-safe to fix url-regex vulnerability ([#297](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/297)) ([157ef61](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/157ef61146b9b72feeaef8004bf60e9e754f28e8))

## [5.14.3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.2...v5.14.3) (2020-08-18)

**Note:** Version bump only for package @metascraper/helpers

## [5.14.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.14.1...v5.14.2) (2020-08-10)

### Bug Fixes

* ensure to parse timestamp dates ([#295](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/295)) ([7b1c9db](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/7b1c9dbb7ca3d193673f5c723e3052f760b7bab3))

## [5.13.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.13.1...v5.13.2) (2020-08-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.13.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.13.0...v5.13.1) (2020-07-28)

**Note:** Version bump only for package @metascraper/helpers

## [5.12.19](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.12.18...v5.12.19) (2020-07-20)

**Note:** Version bump only for package @metascraper/helpers

## [5.12.17](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.12.16...v5.12.17) (2020-07-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.12.16](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.12.15...v5.12.16) (2020-07-08)

### Reverts

* Revert "fix: use chrono english parsing" ([dbf5a19](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/dbf5a19e7fbf74813314d49d1c3a9ee436d8613d))

## [5.12.15](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.12.14...v5.12.15) (2020-07-08)

### Bug Fixes

* use chrono english parsing ([692e5ca](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/692e5ca3f27dbfd9913d3f1fa68bdc3bb8b8d270))

## [5.12.14](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.12.13...v5.12.14) (2020-07-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.21](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.20...v5.11.21) (2020-06-06)

### Bug Fixes

* .isUrl for relative URLs ([4590fdf](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/4590fdf48eec95cb01082a7232104a4c5e90e2f9))

## [5.11.20](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.19...v5.11.20) (2020-06-06)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.16](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.15...v5.11.16) (2020-05-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.14](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.13...v5.11.14) (2020-05-24)

### Bug Fixes

* consider NaN as falsy value ([bec5c10](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/bec5c10d59563b39272004be1f9242d2417cd846))

## [5.11.10](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.9...v5.11.10) (2020-04-27)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.9](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.8...v5.11.9) (2020-04-14)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.8](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.7...v5.11.8) (2020-04-04)

**Note:** Version bump only for package @metascraper/helpers

## [5.11.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.5...v5.11.6) (2020-03-05)

### Bug Fixes

* resolve memoize-one esm ([f0d2d5e](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/f0d2d5e469f8775d155509bd5b264aaae3a5018b))

## [5.11.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.11.0...v5.11.1) (2020-02-13)

**Note:** Version bump only for package @metascraper/helpers

## [5.10.7](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.10.6...v5.10.7) (2020-02-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.10.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.10.5...v5.10.6) (2020-01-22)

**Note:** Version bump only for package @metascraper/helpers

## [5.10.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.10.4...v5.10.5) (2020-01-18)

**Note:** Version bump only for package @metascraper/helpers

## [5.10.3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.10.2...v5.10.3) (2020-01-15)

**Note:** Version bump only for package @metascraper/helpers

## [5.9.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.9.4...v5.9.5) (2020-01-07)

**Note:** Version bump only for package @metascraper/helpers

## [5.8.13](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.12...v5.8.13) (2019-12-21)

**Note:** Version bump only for package @metascraper/helpers

## [5.8.12](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.11...v5.8.12) (2019-12-17)

### Bug Fixes

* parse years ([c65f73e](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/c65f73ed4c3446ec9f72dd2d8a7b7e97d815fabd))

## [5.8.10](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.9...v5.8.10) (2019-12-13)

### Bug Fixes

* **metascrapper-date:** chrono as default date parser fix [#241](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/241) ([#244](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/244)) ([87e40fe](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/87e40fe65e0c01039793e0ffa359cd07e4315d89))

## [5.8.7](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.6...v5.8.7) (2019-11-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.8.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.5...v5.8.6) (2019-11-11)

**Note:** Version bump only for package @metascraper/helpers

## [5.8.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.8.4...v5.8.5) (2019-11-11)

### Bug Fixes

* ensure chrono output is a date ([2391f15](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/2391f15a31de63943a4296baaec21b632da0a5c0))

# [5.8.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.21...v5.8.0) (2019-11-08)

### Features

* add spotify integration ([#232](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/232)) ([74cd3ac](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/74cd3ac112323baef229b5b49075343997bc628a))

## [5.7.21](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.20...v5.7.21) (2019-11-08)

**Note:** Version bump only for package @metascraper/helpers

## [5.7.17](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.16...v5.7.17) (2019-10-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.7.14](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.13...v5.7.14) (2019-10-24)

**Note:** Version bump only for package @metascraper/helpers

## [5.7.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.5...v5.7.6) (2019-09-29)

**Note:** Version bump only for package @metascraper/helpers

## [5.7.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.4...v5.7.5) (2019-09-23)

**Note:** Version bump only for package @metascraper/helpers

## [5.7.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.7.3...v5.7.4) (2019-09-13)

**Note:** Version bump only for package @metascraper/helpers

# [5.7.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.8...v5.7.0) (2019-09-12)

### Features

* fixes [#207](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/207): parse multiple json-ld blocks ([#208](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/208)) ([0c8ee94](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/0c8ee94))

## [5.6.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.5...v5.6.6) (2019-08-22)

### Bug Fixes

* linter ([ef3c6ed](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/ef3c6ed))

## [5.6.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.4...v5.6.5) (2019-08-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.6.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.3...v5.6.4) (2019-08-01)

**Note:** Version bump only for package @metascraper/helpers

## [5.6.3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.2...v5.6.3) (2019-07-20)

**Note:** Version bump only for package @metascraper/helpers

## [5.6.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.1...v5.6.2) (2019-07-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.6.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.6.0...v5.6.1) (2019-07-10)

### Bug Fixes

* value detection ([#190](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/190)) ([db84e16](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/db84e16))

# [5.6.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.5.4...v5.6.0) (2019-07-10)

### Features

* add test function to rules bundle ([#189](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/189)) ([7c209e9](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/7c209e9)), closes [#184](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/184)

## [5.5.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.5.3...v5.5.4) (2019-07-04)

**Note:** Version bump only for package @metascraper/helpers

# [5.5.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.7...v5.5.0) (2019-06-20)

### Features

* add metascraper-uol ([#183](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/183)) ([2a06b1d](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/2a06b1d))

## [5.4.7](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.6...v5.4.7) (2019-06-20)

**Note:** Version bump only for package @metascraper/helpers

## [5.4.6](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.5...v5.4.6) (2019-06-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.4.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.4...v5.4.5) (2019-06-19)

**Note:** Version bump only for package @metascraper/helpers

## [5.4.3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.2...v5.4.3) (2019-06-12)

**Note:** Version bump only for package @metascraper/helpers

## [5.4.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.1...v5.4.2) (2019-06-05)

**Note:** Version bump only for package @metascraper/helpers

## [5.4.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.4.0...v5.4.1) (2019-06-05)

### Bug Fixes

* ensure value exist ([3132a92](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/3132a92))

## [5.3.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.3.3...v5.3.4) (2019-05-30)

**Note:** Version bump only for package @metascraper/helpers

## [5.2.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.2.3...v5.2.4) (2019-05-07)

### Bug Fixes

* gif as image format ([#171](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/171)) ([1fbdae2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/1fbdae2))

# [5.1.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.0.2...v5.1.0) (2019-04-03)

**Note:** Version bump only for package @metascraper/helpers

## [5.0.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v5.0.1...v5.0.2) (2019-03-31)

**Note:** Version bump only for package @metascraper/helpers

# [5.0.0](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.10.3...v5.0.0) (2019-03-17)

**Note:** Version bump only for package @metascraper/helpers

## [4.10.2](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.10.1...v4.10.2) (2019-03-16)

### Bug Fixes

* add author size limitation ([#154](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/154)) ([c1df0d3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/c1df0d3))

## [4.10.1](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.10.0...v4.10.1) (2019-01-25)

**Note:** Version bump only for package @metascraper/helpers

## [4.8.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.8.4...v4.8.5) (2018-12-25)

**Note:** Version bump only for package @metascraper/helpers

## [4.8.4](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.8.3...v4.8.4) (2018-12-16)

### Bug Fixes

* avoid use generic publisher ([#141](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/issues/141)) ([c13f833](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/commit/c13f833))

## [4.8.3](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.8.2...v4.8.3) (2018-12-15)

**Note:** Version bump only for package @metascraper/helpers

## [4.5.5](https://github.com/microlinkhq/metascraper/tree/master/packages/metascraper-helpers/compare/v4.5.5-alpha.0...v4.5.5) (2018-10-21)

**Note:** Version bump only for package @metascraper/helpers
