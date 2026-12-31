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

## [7.0.12](https://github.com/microlinkhq/metascraper/compare/v7.0.11...v7.0.12) (2026-12-30)

### Bug Fixes

* ask a broken icon or manifest host once every five minutes ([#998](https://github.com/microlinkhq/metascraper/issues/998)) ([24d7324](https://github.com/microlinkhq/metascraper/commit/24d73240a62b405511d0b7c010581f04c413c6a1))

## [7.0.11](https://github.com/microlinkhq/metascraper/compare/v7.0.10...v7.0.11) (2026-12-30)

### Bug Fixes

* do not cache a failed icon or manifest download as an absence ([#996](https://github.com/microlinkhq/metascraper/issues/996)) ([ab1df85](https://github.com/microlinkhq/metascraper/commit/ab1df85d64a9fb01be38a55776214f281a6b8435))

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

**Note:** Version bump only for package metascraper

## [7.0.5](https://github.com/microlinkhq/metascraper/compare/v7.0.4...v7.0.5) (2026-12-28)

**Note:** Version bump only for package metascraper

## [7.0.4](https://github.com/microlinkhq/metascraper/compare/v7.0.3...v7.0.4) (2026-12-27)

### Bug Fixes

* **metascraper:** look rules up by own property ([#988](https://github.com/microlinkhq/metascraper/issues/988)) ([ba9ef27](https://github.com/microlinkhq/metascraper/commit/ba9ef27e7613e7da197c8be7f02a2bf548c94a80))

## [7.0.3](https://github.com/microlinkhq/metascraper/compare/v7.0.2...v7.0.3) (2026-12-27)

### Bug Fixes

* **helpers:** read the day of dates like "6. August 2009" ([#986](https://github.com/microlinkhq/metascraper/issues/986)) ([54a348d](https://github.com/microlinkhq/metascraper/commit/54a348d0deb4afa9e1b9b3873e4a0d033f47a90b))

## [7.0.2](https://github.com/microlinkhq/metascraper/compare/v7.0.1...v7.0.2) (2026-12-27)

**Note:** Version bump only for package metascraper

## [7.0.1](https://github.com/microlinkhq/metascraper/compare/v7.0.0...v7.0.1) (2026-12-26)

### Bug Fixes

* **helpers:** don't read a time without a date as today ([#984](https://github.com/microlinkhq/metascraper/issues/984)) ([a6e1e6d](https://github.com/microlinkhq/metascraper/commit/a6e1e6dedb2232defd9a575f1a0db1259300b805))

# [7.0.0](https://github.com/microlinkhq/metascraper/compare/v6.0.12...v7.0.0) (2026-12-25)

* feat!: move to got 16 (#985) ([91b5dfc](https://github.com/microlinkhq/metascraper/commit/91b5dfc2ab012fd7be2eebf03c4b16a596dd751c)), references [#985](https://github.com/microlinkhq/metascraper/issues/985)

### BREAKING CHANGES

* `gotOpts` follows got 16. `lookup` is now `dnsLookup`, `timeout` and `retry` are objects where the package calls got itself, and the packages need Node.js 22.12 or later. `metascraper-logo-bimi` declares Node.js 24.

## [6.0.12](https://github.com/microlinkhq/metascraper/compare/v6.0.11...v6.0.12) (2026-12-23)

### Bug Fixes

* **logo-favicon,manifest:** rank icons with several sizes by the biggest one ([#981](https://github.com/microlinkhq/metascraper/issues/981)) ([e0855b3](https://github.com/microlinkhq/metascraper/commit/e0855b3eef67c7cddf074671782ad359d1fc050c))

## [6.0.11](https://github.com/microlinkhq/metascraper/compare/v6.0.10...v6.0.11) (2026-12-22)

### Bug Fixes

* **helpers:** accept audio/mpeg, audio/mp4 and audio/webm in audio meta tags ([#983](https://github.com/microlinkhq/metascraper/issues/983)) ([cd1a79a](https://github.com/microlinkhq/metascraper/commit/cd1a79af7824c471566dbe5ec239e95b904a9fd3)), closes [#982](https://github.com/microlinkhq/metascraper/issues/982)

## [6.0.10](https://github.com/microlinkhq/metascraper/compare/v6.0.9...v6.0.10) (2026-12-22)

**Note:** Version bump only for package metascraper

## [6.0.9](https://github.com/microlinkhq/metascraper/compare/v6.0.8...v6.0.9) (2026-12-19)

### Bug Fixes

* **helpers:** treat a stringified undefined or null as no URL ([#977](https://github.com/microlinkhq/metascraper/issues/977)) ([68fa6f5](https://github.com/microlinkhq/metascraper/commit/68fa6f509f894a6629ae4782db42332c7b79b621))

## [6.0.8](https://github.com/microlinkhq/metascraper/compare/v6.0.7...v6.0.8) (2026-12-12)

### Bug Fixes

* **types:** declare every package the published index.d.ts files import ([#974](https://github.com/microlinkhq/metascraper/issues/974)) ([11ce63c](https://github.com/microlinkhq/metascraper/commit/11ce63c8fbbebb665e22e0e52d1661e7f9063375)), closes [#969](https://github.com/microlinkhq/metascraper/issues/969)

## [6.0.7](https://github.com/microlinkhq/metascraper/compare/v6.0.6...v6.0.7) (2026-12-12)

### Bug Fixes

* **iframe:** resolve twitter:player against the page and escape its attributes ([#952](https://github.com/microlinkhq/metascraper/issues/952)) ([5e4741e](https://github.com/microlinkhq/metascraper/commit/5e4741e2238935464c093286060c492495f76398))

## [6.0.6](https://github.com/microlinkhq/metascraper/compare/v6.0.5...v6.0.6) (2026-12-12)

**Note:** Version bump only for package metascraper

## [6.0.5](https://github.com/microlinkhq/metascraper/compare/v6.0.4...v6.0.5) (2026-12-10)

### Bug Fixes

* **benchmark:** run the library comparison again and drop the finished readability benchmark ([#966](https://github.com/microlinkhq/metascraper/issues/966)) ([47a39fe](https://github.com/microlinkhq/metascraper/commit/47a39fe8a02093ac5d4540fa4a5e19915bf6e787)), closes [#959](https://github.com/microlinkhq/metascraper/issues/959), references [#959](https://github.com/microlinkhq/metascraper/issues/959)

## [6.0.4](https://github.com/microlinkhq/metascraper/compare/v6.0.3...v6.0.4) (2026-12-10)

**Note:** Version bump only for package metascraper

## [6.0.3](https://github.com/microlinkhq/metascraper/compare/v6.0.2...v6.0.3) (2026-12-10)

### Bug Fixes

* **cheerio-repl:** print the real bin name and declare runtime deps ([#964](https://github.com/microlinkhq/metascraper/issues/964)) ([8381663](https://github.com/microlinkhq/metascraper/commit/838166391efa63d3c95188935a86e4a1b43ed63f)), closes [#961](https://github.com/microlinkhq/metascraper/issues/961)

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

### Features

* **video:** opt out of HLS playlists as video ([#938](https://github.com/microlinkhq/metascraper/issues/938)) ([ad951e7](https://github.com/microlinkhq/metascraper/commit/ad951e72404c0d2a5d07b15e77a62ef09635d4b7))

## [5.60.13](https://github.com/microlinkhq/metascraper/compare/v5.60.12...v5.60.13) (2026-12-10)

**Note:** Version bump only for package metascraper

## [5.60.12](https://github.com/microlinkhq/metascraper/compare/v5.60.11...v5.60.12) (2026-12-09)

### Bug Fixes

* **pinterest:** match Pinterest's real hosts, not any pinterest.* domain ([#949](https://github.com/microlinkhq/metascraper/issues/949)) ([80c9e3a](https://github.com/microlinkhq/metascraper/commit/80c9e3afa98b7d6ceefab83fae8968bd7c947544)), closes [#933](https://github.com/microlinkhq/metascraper/issues/933)

## [5.60.11](https://github.com/microlinkhq/metascraper/compare/v5.60.10...v5.60.11) (2026-12-09)

### Bug Fixes

* **readability,defuddle:** read each document once per bundle instance ([#948](https://github.com/microlinkhq/metascraper/issues/948)) ([56bc53b](https://github.com/microlinkhq/metascraper/commit/56bc53bbd5582ef74f92556629d55d08e5512de1)), closes [#932](https://github.com/microlinkhq/metascraper/issues/932)

## [5.60.10](https://github.com/microlinkhq/metascraper/compare/v5.60.9...v5.60.10) (2026-12-09)

### Bug Fixes

* **x:** no profile title for routes that are not a profile ([#947](https://github.com/microlinkhq/metascraper/issues/947)) ([9d66cbf](https://github.com/microlinkhq/metascraper/commit/9d66cbf31c3dfaf560a538265c0044ab772da882)), closes [#931](https://github.com/microlinkhq/metascraper/issues/931)

## [5.60.9](https://github.com/microlinkhq/metascraper/compare/v5.60.8...v5.60.9) (2026-12-09)

### Bug Fixes

* **logo-favicon:** pass content types, not the tuple, for <link> icons ([#946](https://github.com/microlinkhq/metascraper/issues/946)) ([b71b8cc](https://github.com/microlinkhq/metascraper/commit/b71b8cc0982ea19b32f4b339faff1d2b4ce14238)), closes [#930](https://github.com/microlinkhq/metascraper/issues/930)

## [5.60.8](https://github.com/microlinkhq/metascraper/compare/v5.60.7...v5.60.8) (2026-12-09)

### Bug Fixes

* **iframe:** skip an oEmbed link whose href cannot be resolved ([#945](https://github.com/microlinkhq/metascraper/issues/945)) ([29e2986](https://github.com/microlinkhq/metascraper/commit/29e2986aa7b2dd0408529b38380cb0dc8d408a36)), closes [#929](https://github.com/microlinkhq/metascraper/issues/929)

## [5.60.7](https://github.com/microlinkhq/metascraper/compare/v5.60.6...v5.60.7) (2026-12-09)

### Bug Fixes

* **video,audio:** accept a sync getIframe ([#944](https://github.com/microlinkhq/metascraper/issues/944)) ([42360ae](https://github.com/microlinkhq/metascraper/commit/42360ae4c92bcdace4301189ea070b80e8b8f113)), closes [#928](https://github.com/microlinkhq/metascraper/issues/928)

## [5.60.6](https://github.com/microlinkhq/metascraper/compare/v5.60.5...v5.60.6) (2026-12-09)

### Bug Fixes

* **video,media-provider:** validate posters and thumbnails as images ([#943](https://github.com/microlinkhq/metascraper/issues/943)) ([db60b19](https://github.com/microlinkhq/metascraper/commit/db60b19ae0bd258056dada9bd16a9a760f4afea8)), closes [#927](https://github.com/microlinkhq/metascraper/issues/927)

## [5.60.5](https://github.com/microlinkhq/metascraper/compare/v5.60.4...v5.60.5) (2026-12-09)

### Bug Fixes

* **audio:** resolve relative <a href> links against the page url ([#942](https://github.com/microlinkhq/metascraper/issues/942)) ([8082dff](https://github.com/microlinkhq/metascraper/commit/8082dff272a0374d1d03f88449143dede7793da0)), closes [#926](https://github.com/microlinkhq/metascraper/issues/926)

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

**Note:** Version bump only for package metascraper

# [5.60.0](https://github.com/microlinkhq/metascraper/compare/v5.59.8...v5.60.0) (2026-12-09)

### Features

* **media-provider:** opt out of HLS playlists as audio and video ([#916](https://github.com/microlinkhq/metascraper/issues/916)) ([b75afdc](https://github.com/microlinkhq/metascraper/commit/b75afdc4786b0693e1c50a6dbbf7da6bb8a0614e))

## [5.59.8](https://github.com/microlinkhq/metascraper/compare/v5.59.7...v5.59.8) (2026-12-09)

### Bug Fixes

* **logo:** resolve a relative logo before handing it to the filter ([#919](https://github.com/microlinkhq/metascraper/issues/919)) ([55fa0b3](https://github.com/microlinkhq/metascraper/commit/55fa0b3c3308324a556315e13c57aeabcbf7e55d))
* **manifest:** resolve icon src against the manifest url ([#920](https://github.com/microlinkhq/metascraper/issues/920)) ([2726702](https://github.com/microlinkhq/metascraper/commit/27267022c3e536f5231e0bb5836288a9992cd4f3))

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

## [5.59.2](https://github.com/microlinkhq/metascraper/compare/v5.59.1...v5.59.2) (2026-12-06)

### Bug Fixes

* **image:** skip beacons, placeholders and hidden imgs ([#902](https://github.com/microlinkhq/metascraper/issues/902)) ([6f5db1a](https://github.com/microlinkhq/metascraper/commit/6f5db1a8fa008a8af770461670e6b167ad74f17e)), closes [#899](https://github.com/microlinkhq/metascraper/issues/899) [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904)

## [5.59.1](https://github.com/microlinkhq/metascraper/compare/v5.59.0...v5.59.1) (2026-12-06)

### Bug Fixes

* **amazon:** match store domains by allowlist, read the main image first ([#912](https://github.com/microlinkhq/metascraper/issues/912)) ([7dc3b3f](https://github.com/microlinkhq/metascraper/commit/7dc3b3fcd9605eeb91494351e4401ed9e3650af1)), closes [#902](https://github.com/microlinkhq/metascraper/issues/902) [#899](https://github.com/microlinkhq/metascraper/issues/899)

# [5.59.0](https://github.com/microlinkhq/metascraper/compare/v5.58.14...v5.59.0) (2026-12-05)

### Features

* **media-provider:** accept the youtube-dl runner as an option ([#910](https://github.com/microlinkhq/metascraper/issues/910)) ([9e822a5](https://github.com/microlinkhq/metascraper/commit/9e822a57c27f9a4ec8638b2881b2282bbecbe254))

## [5.58.14](https://github.com/microlinkhq/metascraper/compare/v5.58.13...v5.58.14) (2026-12-05)

### Bug Fixes

* **media-provider:** give each args call its own copy of the default flags ([#900](https://github.com/microlinkhq/metascraper/issues/900)) ([40fd120](https://github.com/microlinkhq/metascraper/commit/40fd12091f57e202393db644756e832d7e2e6de0))

## [5.58.13](https://github.com/microlinkhq/metascraper/compare/v5.58.12...v5.58.13) (2026-12-05)

### Bug Fixes

* **helpers:** validate URLs and read extensions in linear time ([#907](https://github.com/microlinkhq/metascraper/issues/907)) ([7088baa](https://github.com/microlinkhq/metascraper/commit/7088baaa622562f575b9420b6599ab7eb89d308d)), closes [#904](https://github.com/microlinkhq/metascraper/issues/904) [#904](https://github.com/microlinkhq/metascraper/issues/904)

## [5.58.12](https://github.com/microlinkhq/metascraper/compare/v5.58.11...v5.58.12) (2026-12-03)

**Note:** Version bump only for package metascraper

## [5.58.11](https://github.com/microlinkhq/metascraper/compare/v5.58.10...v5.58.11) (2026-11-30)

**Note:** Version bump only for package metascraper

## [5.58.10](https://github.com/microlinkhq/metascraper/compare/v5.58.9...v5.58.10) (2026-11-26)

**Note:** Version bump only for package metascraper

## [5.58.9](https://github.com/microlinkhq/metascraper/compare/v5.58.8...v5.58.9) (2026-11-23)

### Bug Fixes

* memoize readability, instagram and tiktok per document, not per url ([#894](https://github.com/microlinkhq/metascraper/issues/894)) ([03afa46](https://github.com/microlinkhq/metascraper/commit/03afa46b8bb102e09c09641cff847f7fb3128873))

## [5.58.8](https://github.com/microlinkhq/metascraper/compare/v5.58.7...v5.58.8) (2026-11-19)

### Bug Fixes

* **defuddle:** require defuddle ~0.19.7 ([#893](https://github.com/microlinkhq/metascraper/issues/893)) ([5c19763](https://github.com/microlinkhq/metascraper/commit/5c19763f121b7ac74170585d6f00372e1f3436d7))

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

## [5.58.3](https://github.com/microlinkhq/metascraper/compare/v5.58.2...v5.58.3) (2026-09-18)

### Bug Fixes

* **metascraper-tiktok:** read rehydration JSON ([#885](https://github.com/microlinkhq/metascraper/issues/885)) ([1ce9525](https://github.com/microlinkhq/metascraper/commit/1ce952566fdc3797f2efbdee8a6a3cdfb46a6349))

## [5.58.2](https://github.com/microlinkhq/metascraper/compare/v5.58.1...v5.58.2) (2026-09-17)

### Bug Fixes

* **metascraper-instagram:** prefer larger post image ([#883](https://github.com/microlinkhq/metascraper/issues/883)) ([f994913](https://github.com/microlinkhq/metascraper/commit/f994913b7b3c33039844b1b6b061ec4f3cdfa348))

## [5.58.1](https://github.com/microlinkhq/metascraper/compare/v5.58.0...v5.58.1) (2026-09-17)

### Bug Fixes

* **metascraper-instagram:** prefer 180px apple-touch logo ([#882](https://github.com/microlinkhq/metascraper/issues/882)) ([a586af5](https://github.com/microlinkhq/metascraper/commit/a586af51d3852d66b81edbf40c18d3a3557e00ec))
* use @kikobeats/got to support Node.js 24.20 ([#881](https://github.com/microlinkhq/metascraper/issues/881)) ([41a626b](https://github.com/microlinkhq/metascraper/commit/41a626b911a7e5297e6b0854c109a54ec8e765d7)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

# [5.58.0](https://github.com/microlinkhq/metascraper/compare/v5.57.0...v5.58.0) (2026-09-15)

### Bug Fixes

* **metascraper-pinterest:** prefer JSON-LD avatar ([#880](https://github.com/microlinkhq/metascraper/issues/880)) ([1907895](https://github.com/microlinkhq/metascraper/commit/19078956fcc2dd098696fa4f848a5a27725829ec))

### Features

* add metascraper-pinterest ([#879](https://github.com/microlinkhq/metascraper/issues/879)) ([6ba963b](https://github.com/microlinkhq/metascraper/commit/6ba963b427eb0fd50dcc416fa5588095c036b21b))

# [5.57.0](https://github.com/microlinkhq/metascraper/compare/v5.56.2...v5.57.0) (2026-08-19)

### Features

* add metascraper-imdb ([#876](https://github.com/microlinkhq/metascraper/issues/876)) ([b10eabb](https://github.com/microlinkhq/metascraper/commit/b10eabb0c36009f35c5ce6be0cb63057b42d5aa1))

## [5.56.2](https://github.com/microlinkhq/metascraper/compare/v5.56.1...v5.56.2) (2026-08-17)

**Note:** Version bump only for package metascraper

## [5.56.1](https://github.com/microlinkhq/metascraper/compare/v5.56.0...v5.56.1) (2026-08-17)

### Bug Fixes

* **author:** fall back to twitter:creator ([#874](https://github.com/microlinkhq/metascraper/issues/874)) ([d1ec557](https://github.com/microlinkhq/metascraper/commit/d1ec557fdeb1f44d3bb9f1543a88fa4d0e0055c4)), closes [#author-group](https://github.com/microlinkhq/metascraper/issues/author-group) [#author-group](https://github.com/microlinkhq/metascraper/issues/author-group)

# [5.56.0](https://github.com/microlinkhq/metascraper/compare/v5.55.2...v5.56.0) (2026-08-15)

### Features

* add metascraper-citation ([#873](https://github.com/microlinkhq/metascraper/issues/873)) ([31bceb1](https://github.com/microlinkhq/metascraper/commit/31bceb150afd7dd842773ac12a9799f4fbda7271))

## [5.55.2](https://github.com/microlinkhq/metascraper/compare/v5.55.1...v5.55.2) (2026-08-13)

### Bug Fixes

* **helpers:** keep CGI + in query strings ([#872](https://github.com/microlinkhq/metascraper/issues/872)) ([4743562](https://github.com/microlinkhq/metascraper/commit/474356207e70c989654a1e2c4da7af025daf7a3f))

## [5.55.1](https://github.com/microlinkhq/metascraper/compare/v5.55.0...v5.55.1) (2026-08-10)

### Bug Fixes

* **youtube:** date a video by its upload date ([#869](https://github.com/microlinkhq/metascraper/issues/869)) ([7040d5c](https://github.com/microlinkhq/metascraper/commit/7040d5c832d7cc34c8ad61b3e97e4adb080770a6))

# [5.55.0](https://github.com/microlinkhq/metascraper/compare/v5.54.1...v5.55.0) (2026-08-09)

### Features

* **helpers:** pass propName to validate ([#868](https://github.com/microlinkhq/metascraper/issues/868)) ([8e0a75f](https://github.com/microlinkhq/metascraper/commit/8e0a75f9d0ae5896ecae7776c5ca00ca87d954d2))

## [5.54.1](https://github.com/microlinkhq/metascraper/compare/v5.54.0...v5.54.1) (2026-08-07)

**Note:** Version bump only for package metascraper

# [5.54.0](https://github.com/microlinkhq/metascraper/compare/v5.53.1...v5.54.0) (2026-08-07)

### Features

* **helpers:** add rule-level validate (like test) ([#866](https://github.com/microlinkhq/metascraper/issues/866)) ([d40856b](https://github.com/microlinkhq/metascraper/commit/d40856b05ee271baa0322288da7d9c8f0ce68177))

## [5.53.1](https://github.com/microlinkhq/metascraper/compare/v5.53.0...v5.53.1) (2026-08-02)

### Bug Fixes

* keep the favicon body under reachable-url v2 ([#865](https://github.com/microlinkhq/metascraper/issues/865)) ([ce4536f](https://github.com/microlinkhq/metascraper/commit/ce4536f173309c6e7fa429f3d953178336100e7b))

# [5.53.0](https://github.com/microlinkhq/metascraper/compare/v5.52.1...v5.53.0) (2026-07-30)

### Features

* **helpers:** read the declared protocol instead of resolving it ([#864](https://github.com/microlinkhq/metascraper/issues/864)) ([2d72298](https://github.com/microlinkhq/metascraper/commit/2d72298eda16e72cc46c32ce2f6a0d4f30e88655))

## [5.52.1](https://github.com/microlinkhq/metascraper/compare/v5.52.0...v5.52.1) (2026-07-29)

**Note:** Version bump only for package metascraper

# [5.52.0](https://github.com/microlinkhq/metascraper/compare/v5.51.2...v5.52.0) (2026-07-29)

### Features

* add metascraper-logo-bimi ([#861](https://github.com/microlinkhq/metascraper/issues/861)) ([b178b76](https://github.com/microlinkhq/metascraper/commit/b178b761de63c693c316ab8fa29fe6f0d29231d4))

## [5.51.2](https://github.com/microlinkhq/metascraper/compare/v5.51.1...v5.51.2) (2026-06-30)

### Bug Fixes

* **metascraper-amazon:** match Amazon domains via PSL hostname, not substring regex ([#852](https://github.com/microlinkhq/metascraper/issues/852)) ([ec0d494](https://github.com/microlinkhq/metascraper/commit/ec0d494dcc37b48c2091505a2a305762f965a257)), closes [#851](https://github.com/microlinkhq/metascraper/issues/851)

## [5.51.1](https://github.com/microlinkhq/metascraper/compare/v5.51.0...v5.51.1) (2026-06-19)

**Note:** Version bump only for package metascraper

# [5.51.0](https://github.com/microlinkhq/metascraper/compare/v5.50.7...v5.51.0) (2026-06-16)

### Features

* **defuddle:** add preprocess and defuddleOpts options ([#844](https://github.com/microlinkhq/metascraper/issues/844)) ([c0717b5](https://github.com/microlinkhq/metascraper/commit/c0717b5d3ad4edc8c2e6f00ab4fb47017640207a))

## [5.50.7](https://github.com/microlinkhq/metascraper/compare/v5.50.6...v5.50.7) (2026-06-16)

**Note:** Version bump only for package metascraper

## [5.50.6](https://github.com/microlinkhq/metascraper/compare/v5.50.5...v5.50.6) (2026-06-09)

**Note:** Version bump only for package metascraper

## [5.50.5](https://github.com/microlinkhq/metascraper/compare/v5.50.4...v5.50.5) (2026-06-09)

**Note:** Version bump only for package metascraper

## [5.50.4](https://github.com/microlinkhq/metascraper/compare/v5.50.3...v5.50.4) (2026-06-04)

**Note:** Version bump only for package metascraper

## [5.50.3](https://github.com/microlinkhq/metascraper/compare/v5.50.2...v5.50.3) (2026-05-11)

**Note:** Version bump only for package metascraper

## [5.50.2](https://github.com/microlinkhq/metascraper/compare/v5.50.1...v5.50.2) (2026-04-24)

**Note:** Version bump only for package metascraper

## [5.50.1](https://github.com/microlinkhq/metascraper/compare/v5.50.0...v5.50.1) (2026-04-14)

### Bug Fixes

* **security:** bump lodash from ~4.17.23 to ~4.18.0 ([#833](https://github.com/microlinkhq/metascraper/issues/833)) ([e89d9d3](https://github.com/microlinkhq/metascraper/commit/e89d9d3f0bfdebd76aba8cb5561b146152872cfb)), closes [#832](https://github.com/microlinkhq/metascraper/issues/832)

# [5.50.0](https://github.com/microlinkhq/metascraper/compare/v5.49.25...v5.50.0) (2026-03-20)

### Features

* defuddle ([#829](https://github.com/microlinkhq/metascraper/issues/829)) ([eb5b8eb](https://github.com/microlinkhq/metascraper/commit/eb5b8eb4e83d1e6f9cbc03a48b16c0e90a4fa686))

## [5.49.25](https://github.com/microlinkhq/metascraper/compare/v5.49.24...v5.49.25) (2026-03-07)

### Bug Fixes

* **helpers:** terminate iframe workers after settle ([#809](https://github.com/microlinkhq/metascraper/issues/809)) ([c7317ac](https://github.com/microlinkhq/metascraper/commit/c7317ac628c3112dc7bda259de815f9d651b2f6c))
* **instagram:** avoid stale description cache for date parsing ([#804](https://github.com/microlinkhq/metascraper/issues/804)) ([31ac6c3](https://github.com/microlinkhq/metascraper/commit/31ac6c3b870484ffd4fa8d5d368d59728eab2299))
* **manifest:** fallback publisher to name when short_name missing ([#803](https://github.com/microlinkhq/metascraper/issues/803)) ([0fc8043](https://github.com/microlinkhq/metascraper/commit/0fc8043050a12d0acf0478e80833a3d1942ef0c7))
* **media-provider:** bound retry loop and add coverage ([#800](https://github.com/microlinkhq/metascraper/issues/800)) ([2be6d3b](https://github.com/microlinkhq/metascraper/commit/2be6d3b08d63a6edbd601b184cae338e911f6114))
* regression ([#813](https://github.com/microlinkhq/metascraper/issues/813)) ([64aa483](https://github.com/microlinkhq/metascraper/commit/64aa483a9b4b076b907f292d926f74c3c8bab7eb))
* rule error isolation ([#801](https://github.com/microlinkhq/metascraper/issues/801)) ([5c702f0](https://github.com/microlinkhq/metascraper/commit/5c702f00b56b351b8ed0b2f959682853213c58b5))
* **tiktok:** fallback date parsing when video id is invalid ([#807](https://github.com/microlinkhq/metascraper/issues/807)) ([f92682a](https://github.com/microlinkhq/metascraper/commit/f92682a0ee770552d39d164dee161e9f9504704a))

### Performance Improvements

* **audio,video:** replace lodash media scans with native loops ([#811](https://github.com/microlinkhq/metascraper/issues/811)) ([c175eb4](https://github.com/microlinkhq/metascraper/commit/c175eb4d02c69dddd82f5083c0ac41222bcf78f3))
* **audio,video:** short-circuit iframe probing on first hit ([#810](https://github.com/microlinkhq/metascraper/issues/810)) ([ac8fc2a](https://github.com/microlinkhq/metascraper/commit/ac8fc2a03e983a194a8b34e6a14b1b133502a1c8))
* **audio:** cache iframe fetches and dedupe probing urls ([#818](https://github.com/microlinkhq/metascraper/issues/818)) ([db184af](https://github.com/microlinkhq/metascraper/commit/db184af45f94dc079d5382f66c0e984ec8d885df))
* **helpers:** use reference-only html dom memoization ([#816](https://github.com/microlinkhq/metascraper/issues/816)) ([bb90b1c](https://github.com/microlinkhq/metascraper/commit/bb90b1cbb1a0470c61611539d339e952a6018690))
* **logo-favicon:** reduce favicon candidate allocations ([#814](https://github.com/microlinkhq/metascraper/issues/814)) ([d2f4291](https://github.com/microlinkhq/metascraper/commit/d2f429164af7f2d32c6c63ca21e940d13584eb2b))
* **media-provider:** select best format in linear time ([#819](https://github.com/microlinkhq/metascraper/issues/819)) ([97587f3](https://github.com/microlinkhq/metascraper/commit/97587f33ed2e4244600a27cb3816d31abb2cc566))
* **metascraper:** fast-path mergeRules in common case ([#820](https://github.com/microlinkhq/metascraper/issues/820)) ([7dc559a](https://github.com/microlinkhq/metascraper/commit/7dc559ab2435b61fffa1822dd75aac9c204ee05f))
* **metascraper:** reduce getData allocations ([#827](https://github.com/microlinkhq/metascraper/issues/827)) ([5c674af](https://github.com/microlinkhq/metascraper/commit/5c674af31952a85907bb8d6fdbdb15e65d9ce2aa))
* **readability:** cache html serialization per htmlDom ([#823](https://github.com/microlinkhq/metascraper/issues/823)) ([a1b10fc](https://github.com/microlinkhq/metascraper/commit/a1b10fcb5708d6cc6ee5ec90c945d6960863b929))
* **readability:** use happy-dom window parser ([#822](https://github.com/microlinkhq/metascraper/issues/822)) ([0333253](https://github.com/microlinkhq/metascraper/commit/033325361132fcb56093e46c6b9ca70b09018c29))
* **video:** share iframe fetch cache across rules ([#817](https://github.com/microlinkhq/metascraper/issues/817)) ([a54cc73](https://github.com/microlinkhq/metascraper/commit/a54cc73e99a67e14237f42c74d2d9cdb3bdbed3d))

### Reverts

* Revert "fix(instagram): avoid stale description cache for date parsing" ([0677cd6](https://github.com/microlinkhq/metascraper/commit/0677cd66f325378c3b0e70e3a0eb4b6ee678c42a))

## [5.49.24](https://github.com/microlinkhq/metascraper/compare/v5.49.23...v5.49.24) (2026-02-17)

### Bug Fixes

* **jsonld:** respect root nodes ([#799](https://github.com/microlinkhq/metascraper/issues/799)) ([b60173a](https://github.com/microlinkhq/metascraper/commit/b60173aa1e06966ac08b16d52c1ed4ae82bc7f33))

## [5.49.23](https://github.com/microlinkhq/metascraper/compare/v5.49.22...v5.49.23) (2026-02-17)

### Bug Fixes

* **helpers:** [@graph](https://github.com/graph) must be an array ([#798](https://github.com/microlinkhq/metascraper/issues/798)) ([9d58749](https://github.com/microlinkhq/metascraper/commit/9d587491ca9073f653d2bdb0eeb3fab241fe2041))

## [5.49.22](https://github.com/microlinkhq/metascraper/compare/v5.49.21...v5.49.22) (2026-01-30)

**Note:** Version bump only for package metascraper

## [5.49.21](https://github.com/microlinkhq/metascraper/compare/v5.49.20...v5.49.21) (2026-01-27)

### Bug Fixes

* **x:** detect embedded image in a post ([#794](https://github.com/microlinkhq/metascraper/issues/794)) ([225e362](https://github.com/microlinkhq/metascraper/commit/225e362728fc6c60e86ea61c1a7d42d14b0e0ce9))

## [5.49.20](https://github.com/microlinkhq/metascraper/compare/v5.49.19...v5.49.20) (2026-01-24)

**Note:** Version bump only for package metascraper

## [5.49.19](https://github.com/microlinkhq/metascraper/compare/v5.49.18...v5.49.19) (2026-01-24)

### Bug Fixes

* declare missing dependency ([#791](https://github.com/microlinkhq/metascraper/issues/791)) ([e26330c](https://github.com/microlinkhq/metascraper/commit/e26330ca038c6c848d97a5c5cce664933af62316)), closes [#790](https://github.com/microlinkhq/metascraper/issues/790)

## [5.49.18](https://github.com/microlinkhq/metascraper/compare/v5.49.17...v5.49.18) (2026-01-23)

**Note:** Version bump only for package metascraper

## [5.49.17](https://github.com/microlinkhq/metascraper/compare/v5.49.16...v5.49.17) (2026-01-22)

**Note:** Version bump only for package metascraper

## [5.49.16](https://github.com/microlinkhq/metascraper/compare/v5.49.15...v5.49.16) (2026-01-22)

### Bug Fixes

* **helpers:** handle invalid data uris ([#788](https://github.com/microlinkhq/metascraper/issues/788)) ([ccad74d](https://github.com/microlinkhq/metascraper/commit/ccad74db0ab4013e8c37dd2eec5ce02218f75b47))

## [5.49.15](https://github.com/microlinkhq/metascraper/compare/v5.49.14...v5.49.15) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.14](https://github.com/microlinkhq/metascraper/compare/v5.49.13...v5.49.14) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.13](https://github.com/microlinkhq/metascraper/compare/v5.49.12...v5.49.13) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.12](https://github.com/microlinkhq/metascraper/compare/v5.49.11...v5.49.12) (2025-12-30)

**Note:** Version bump only for package metascraper

## [5.49.11](https://github.com/microlinkhq/metascraper/compare/v5.49.10...v5.49.11) (2025-12-23)

**Note:** Version bump only for package metascraper

## [5.49.10](https://github.com/microlinkhq/metascraper/compare/v5.49.9...v5.49.10) (2025-12-23)

**Note:** Version bump only for package metascraper

## [5.49.9](https://github.com/microlinkhq/metascraper/compare/v5.49.8...v5.49.9) (2025-12-23)

**Note:** Version bump only for package metascraper

## [5.49.8](https://github.com/microlinkhq/metascraper/compare/v5.49.7...v5.49.8) (2025-12-23)

**Note:** Version bump only for package metascraper

## [5.49.7](https://github.com/microlinkhq/metascraper/compare/v5.49.6...v5.49.7) (2025-12-03)

**Note:** Version bump only for package metascraper

## [5.49.6](https://github.com/microlinkhq/metascraper/compare/v5.49.5...v5.49.6) (2025-10-20)

### Bug Fixes

* **readability:** don't throw under parsing error ([2c11db1](https://github.com/microlinkhq/metascraper/commit/2c11db14fae656d796d2dfb5c5966fc16c9118c2))

## [5.49.5](https://github.com/microlinkhq/metascraper/compare/v5.49.4...v5.49.5) (2025-10-19)

**Note:** Version bump only for package metascraper

## [5.49.4](https://github.com/microlinkhq/metascraper/compare/v5.49.3...v5.49.4) (2025-09-15)

### Bug Fixes

* return ([a5a56a8](https://github.com/microlinkhq/metascraper/commit/a5a56a8d5b06fccd0906c6d5ced9caef72244f72))

## [5.49.3](https://github.com/microlinkhq/metascraper/compare/v5.49.2...v5.49.3) (2025-09-09)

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

# [5.47.0](https://github.com/microlinkhq/metascraper/compare/v5.46.19...v5.47.0) (2025-05-26)

### Features

* **media-provider:** flags → args ([2f1f9e2](https://github.com/microlinkhq/metascraper/commit/2f1f9e2633520094ef413f9f95cd4dd3245b520c))

## [5.46.19](https://github.com/microlinkhq/metascraper/compare/v5.46.18...v5.46.19) (2025-05-25)

**Note:** Version bump only for package metascraper

## [5.46.18](https://github.com/microlinkhq/metascraper/compare/v5.46.17...v5.46.18) (2025-05-25)

**Note:** Version bump only for package metascraper

## [5.46.17](https://github.com/microlinkhq/metascraper/compare/v5.46.16...v5.46.17) (2025-05-24)

**Note:** Version bump only for package metascraper

## [5.46.16](https://github.com/microlinkhq/metascraper/compare/v5.46.15...v5.46.16) (2025-05-24)

**Note:** Version bump only for package metascraper

## [5.46.15](https://github.com/microlinkhq/metascraper/compare/v5.46.14...v5.46.15) (2025-05-11)

### Bug Fixes

* **helpers:** publish folder ([7cd9469](https://github.com/microlinkhq/metascraper/commit/7cd9469c3c8ee8c1a2c1d968b7381f472a513f17))

## [5.46.14](https://github.com/microlinkhq/metascraper/compare/v5.46.13...v5.46.14) (2025-05-11)

### Bug Fixes

* **test:** flaky ([d447ee6](https://github.com/microlinkhq/metascraper/commit/d447ee6d17786b63d4d8c440099c0dba7934d72b))

## [5.46.13](https://github.com/microlinkhq/metascraper/compare/v5.46.12...v5.46.13) (2025-05-07)

### Bug Fixes

* **types:** allow pkgName and test properties on Rules ([1b386cc](https://github.com/microlinkhq/metascraper/commit/1b386cc234113e78c5bf6092da113fbdad61c98d))

## [5.46.12](https://github.com/microlinkhq/metascraper/compare/v5.46.11...v5.46.12) (2025-04-27)

**Note:** Version bump only for package metascraper

## [5.46.11](https://github.com/microlinkhq/metascraper/compare/v5.46.10...v5.46.11) (2025-04-04)

**Note:** Version bump only for package metascraper

## [5.46.10](https://github.com/microlinkhq/metascraper/compare/v5.46.9...v5.46.10) (2025-04-03)

### Bug Fixes

* **helpers:** is-uri take ride of whitespaces ([1c058b6](https://github.com/microlinkhq/metascraper/commit/1c058b65009555ad9a11b6c48e63f3c190faa044))
* typo ([cb2d6f6](https://github.com/microlinkhq/metascraper/commit/cb2d6f67ed300ef0f78f52e888ab2c954b991284))

## [5.46.9](https://github.com/microlinkhq/metascraper/compare/v5.46.8...v5.46.9) (2025-03-08)

### Bug Fixes

* **logo-favicon:** check content-type correctly ([e98c1ca](https://github.com/microlinkhq/metascraper/commit/e98c1cafb2c691b0ba51361ddcf5698d5550452a))

## [5.46.8](https://github.com/microlinkhq/metascraper/compare/v5.46.7...v5.46.8) (2025-02-03)

### Bug Fixes

* **docs:** corner github link ([d64004a](https://github.com/microlinkhq/metascraper/commit/d64004a588ed81bb89dae39233d456d50e180968))
* **logo-favicon:** ensure body is present ([ae909c5](https://github.com/microlinkhq/metascraper/commit/ae909c5309c49c9b64310dacc9a51c385dabdf6c))

### Performance Improvements

* **logo-favicon:** use raw comparison ([a2ecb27](https://github.com/microlinkhq/metascraper/commit/a2ecb278a8f80a3a7fa67bd21d02149b2a833374))

## [5.46.7](https://github.com/microlinkhq/metascraper/compare/v5.46.6...v5.46.7) (2025-01-28)

### Bug Fixes

* **docs:** corner github link ([e5c73d2](https://github.com/microlinkhq/metascraper/commit/e5c73d2a15cab3428990d78f7cf6c39da600b575))

## [5.46.6](https://github.com/microlinkhq/metascraper/compare/v5.46.5...v5.46.6) (2025-01-25)

**Note:** Version bump only for package metascraper

## [5.46.5](https://github.com/microlinkhq/metascraper/compare/v5.46.4...v5.46.5) (2025-01-19)

### Performance Improvements

* **helpers:** remove isMediaUrl memoize ([91b1fe6](https://github.com/microlinkhq/metascraper/commit/91b1fe6f2d9c8932d162dfd0d650cd69be8625d7))

## [5.46.4](https://github.com/microlinkhq/metascraper/compare/v5.46.3...v5.46.4) (2025-01-19)

### Bug Fixes

* **helpers:** add missing memoize.EqualityFirstArgument ([d350837](https://github.com/microlinkhq/metascraper/commit/d3508376409dc80f280b8489fb4f16ba0015b30a))

## [5.46.3](https://github.com/microlinkhq/metascraper/compare/v5.46.2...v5.46.3) (2025-01-19)

### Bug Fixes

* **metrascraper:** add pkgName type ([8b8b9d0](https://github.com/microlinkhq/metascraper/commit/8b8b9d06c8c053a844e764ed6ab5c90ab49da0ee))

### Performance Improvements

* **readability:** add document-write benchmark ([18fdbdd](https://github.com/microlinkhq/metascraper/commit/18fdbddfbd0757ef6c8018b3764e9328c5512dab))

## [5.46.2](https://github.com/microlinkhq/metascraper/compare/v5.46.1...v5.46.2) (2025-01-16)

**Note:** Version bump only for package metascraper

## [5.46.1](https://github.com/microlinkhq/metascraper/compare/v5.46.0...v5.46.1) (2025-01-13)

### Bug Fixes

* add missing dependency ([c044771](https://github.com/microlinkhq/metascraper/commit/c0447715e3b57db39adfeb541558bb22ec4851d3))

# [5.46.0-beta.0](https://github.com/microlinkhq/metascraper/compare/v5.45.29...v5.46.0-beta.0) (2025-01-10)

### Bug Fixes

* load dependency ([6344788](https://github.com/microlinkhq/metascraper/commit/6344788ddbfc27a03f3ce12b2a842cd438574cc5))

### Features

* add profiling support ([9370e3c](https://github.com/microlinkhq/metascraper/commit/9370e3cdde056e86dcc2d189b3b22dd01a310372))

## [5.45.29](https://github.com/microlinkhq/metascraper/compare/v5.45.28...v5.45.29) (2025-01-07)

### Bug Fixes

* **instagram:** remove debug log ([835e5fd](https://github.com/microlinkhq/metascraper/commit/835e5fd4d3460fc9784fbc2b2b25e0358239d12d))

## [5.45.28](https://github.com/microlinkhq/metascraper/compare/v5.45.27...v5.45.28) (2025-01-01)

### Bug Fixes

* **readability:** cache key ([aa41e12](https://github.com/microlinkhq/metascraper/commit/aa41e127c7a872fb199df520170555238e60505f))

## [5.45.27](https://github.com/microlinkhq/metascraper/compare/v5.45.26...v5.45.27) (2024-12-04)

**Note:** Version bump only for package metascraper

## [5.45.26](https://github.com/microlinkhq/metascraper/compare/v5.45.25...v5.45.26) (2024-11-26)

### Bug Fixes

* **logo-favicon:** don't resolve roo path as logo ([16cff65](https://github.com/microlinkhq/metascraper/commit/16cff653f1f920b62e3d5ca2ff5fb4ecf230bb0c))

## [5.45.25](https://github.com/microlinkhq/metascraper/compare/v5.45.24...v5.45.25) (2024-10-18)

**Note:** Version bump only for package metascraper

## [5.45.24](https://github.com/microlinkhq/metascraper/compare/v5.45.23...v5.45.24) (2024-10-05)

### Bug Fixes

* linter ([05c4d30](https://github.com/microlinkhq/metascraper/commit/05c4d305fb3468c493e4e8f48262f20e399b9e9b))
* **metascraper-logo-favicon:** allow URL input and apply priority. closes [#724](https://github.com/microlinkhq/metascraper/issues/724) ([cfe41bb](https://github.com/microlinkhq/metascraper/commit/cfe41bb4ef30ce7d4e6dee418270057706db937c))

## [5.45.23](https://github.com/microlinkhq/metascraper/compare/v5.45.22...v5.45.23) (2024-08-11)

**Note:** Version bump only for package metascraper

## [5.45.22](https://github.com/microlinkhq/metascraper/compare/v5.45.21...v5.45.22) (2024-07-25)

### Bug Fixes

* **logo-favicon:** pass resolveFaviconUrl ([92d1030](https://github.com/microlinkhq/metascraper/commit/92d1030b8e50baae8a3f38279da80d8acf904b58))

## [5.45.21](https://github.com/microlinkhq/metascraper/compare/v5.45.20...v5.45.21) (2024-07-15)

### Bug Fixes

* **logo-favicon:** expose resolveFaviconUrl ([e4ede2d](https://github.com/microlinkhq/metascraper/commit/e4ede2d93340dbacca05e80e0bdb3e3ecf8e1acb))

## [5.45.20](https://github.com/microlinkhq/metascraper/compare/v5.45.19...v5.45.20) (2024-07-15)

**Note:** Version bump only for package metascraper

## [5.45.19](https://github.com/microlinkhq/metascraper/compare/v5.45.18...v5.45.19) (2024-07-03)

**Note:** Version bump only for package metascraper

## [5.45.18](https://github.com/microlinkhq/metascraper/compare/v5.45.17...v5.45.18) (2024-07-02)

**Note:** Version bump only for package metascraper

## [5.45.17](https://github.com/microlinkhq/metascraper/compare/v5.45.16...v5.45.17) (2024-07-01)

**Note:** Version bump only for package metascraper

## [5.45.16](https://github.com/microlinkhq/metascraper/compare/v5.45.15...v5.45.16) (2024-06-30)

### Bug Fixes

* **x:** strip query parameter from title ([9fcf3d7](https://github.com/microlinkhq/metascraper/commit/9fcf3d7b1b72978748d47dd94da0380af9815d22))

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

## [5.45.4](https://github.com/microlinkhq/metascraper/compare/v5.45.3...v5.45.4) (2024-04-18)

**Note:** Version bump only for package metascraper

## [5.45.3](https://github.com/microlinkhq/metascraper/compare/v5.45.2...v5.45.3) (2024-03-23)

### Bug Fixes

* work with tsconfig `module: node16` in ESM ([7e11ac8](https://github.com/microlinkhq/metascraper/commit/7e11ac8fddb738d1764386d4e59455594f8df2b4))

## [5.45.2](https://github.com/microlinkhq/metascraper/compare/v5.45.1...v5.45.2) (2024-03-14)

### Bug Fixes

* **logo-favicon:** ensure url exists ([989448e](https://github.com/microlinkhq/metascraper/commit/989448e37d1ef5839ca8cd123ca09029988ea1e7))

## [5.45.1](https://github.com/microlinkhq/metascraper/compare/v5.45.0...v5.45.1) (2024-02-25)

**Note:** Version bump only for package metascraper

# [5.45.0](https://github.com/microlinkhq/metascraper/compare/v5.44.0...v5.45.0) (2024-02-25)

### Bug Fixes

* **logo-favicon:** favicon.ico with valid content-type ([4c7007d](https://github.com/microlinkhq/metascraper/commit/4c7007d0b6ac76a24d9bf7b2fc8dd5fb31cf0906))

### Features

* **logo-favicon:** add favicon.png support ([8f68b3e](https://github.com/microlinkhq/metascraper/commit/8f68b3e496abf016b1fa472d0e11453246f52b27))

# [5.44.0](https://github.com/microlinkhq/metascraper/compare/v5.43.7...v5.44.0) (2024-02-11)

### Bug Fixes

* linter ([f0700cf](https://github.com/microlinkhq/metascraper/commit/f0700cff8fec522fc06deaa0ab232d1769ec9a96))

### Features

* **logo:** ensure logo from markup is reachable ([9f81b91](https://github.com/microlinkhq/metascraper/commit/9f81b91b64d55c47e2d0a8821b72202cefdf554d))

## [5.43.7](https://github.com/microlinkhq/metascraper/compare/v5.43.6...v5.43.7) (2024-02-10)

### Bug Fixes

* **logo:** avoid data uri with no length ([e4f7eed](https://github.com/microlinkhq/metascraper/commit/e4f7eed5b6ab34ea02d075241ebf16ed4823256a))

## [5.43.6](https://github.com/microlinkhq/metascraper/compare/v5.43.5...v5.43.6) (2024-02-09)

### Bug Fixes

* pass any for keyv types ([711424c](https://github.com/microlinkhq/metascraper/commit/711424c5716fc05567f1cb3fe669750871c7a7c6)), closes [#686](https://github.com/microlinkhq/metascraper/issues/686)

## [5.43.5](https://github.com/microlinkhq/metascraper/compare/v5.43.4...v5.43.5) (2024-01-30)

### Bug Fixes

* **media-provider:** remove debug log ([a5f4e42](https://github.com/microlinkhq/metascraper/commit/a5f4e42c6ff611fc87571c639846ff60d0198530))

## [5.43.4](https://github.com/microlinkhq/metascraper/compare/v5.43.3...v5.43.4) (2024-01-23)

**Note:** Version bump only for package metascraper

## [5.43.3](https://github.com/microlinkhq/metascraper/compare/v5.43.2...v5.43.3) (2024-01-17)

### Performance Improvements

* memoize isMediaUrl ([#688](https://github.com/microlinkhq/metascraper/issues/688)) ([7f577b9](https://github.com/microlinkhq/metascraper/commit/7f577b9afb46c1938e68e14d316ec6fc3c68b14a))

## [5.43.2](https://github.com/microlinkhq/metascraper/compare/v5.43.1...v5.43.2) (2024-01-06)

**Note:** Version bump only for package metascraper

## [5.43.1](https://github.com/microlinkhq/metascraper/compare/v5.43.0...v5.43.1) (2024-01-02)

**Note:** Version bump only for package metascraper

# [5.43.0](https://github.com/microlinkhq/metascraper/compare/v5.42.6...v5.43.0) (2023-12-30)

### Features

* **video:** improve iframe detection ([#683](https://github.com/microlinkhq/metascraper/issues/683)) ([49a37e5](https://github.com/microlinkhq/metascraper/commit/49a37e551f0c6aa36d746906dfdd45559f103f11))

## [5.42.6](https://github.com/microlinkhq/metascraper/compare/v5.42.5...v5.42.6) (2023-12-22)

### Bug Fixes

* **audio:** only consider http URLs ([#678](https://github.com/microlinkhq/metascraper/issues/678)) ([3f03005](https://github.com/microlinkhq/metascraper/commit/3f030056af3b9f3c4f7bd53ef654b92a1809da26))
* **date:** types ([c7bd5c3](https://github.com/microlinkhq/metascraper/commit/c7bd5c3655c93c903530f6245d9157dba5f751db)), closes [#682](https://github.com/microlinkhq/metascraper/issues/682)

## [5.42.5](https://github.com/microlinkhq/metascraper/compare/v5.42.4...v5.42.5) (2023-12-20)

**Note:** Version bump only for package metascraper

## [5.42.4](https://github.com/microlinkhq/metascraper/compare/v5.42.3...v5.42.4) (2023-12-19)

### Bug Fixes

* **metascraper-logo-favicon:** types reference in package.json ([#680](https://github.com/microlinkhq/metascraper/issues/680)) ([ea74174](https://github.com/microlinkhq/metascraper/commit/ea74174fde394248d55263a14a2b38577e5d01f4))

## [5.42.3](https://github.com/microlinkhq/metascraper/compare/v5.42.2...v5.42.3) (2023-12-19)

### Bug Fixes

* types ([0977767](https://github.com/microlinkhq/metascraper/commit/09777671126255c27027701991e1762a6e1fc2ca))

## [5.42.2](https://github.com/microlinkhq/metascraper/compare/v5.42.1...v5.42.2) (2023-12-19)

### Bug Fixes

* **types:** use src folder ([#679](https://github.com/microlinkhq/metascraper/issues/679)) ([bbdf735](https://github.com/microlinkhq/metascraper/commit/bbdf735f8c5ab6fcfa0db39728c018e94f289812))

## [5.42.1](https://github.com/microlinkhq/metascraper/compare/v5.42.0...v5.42.1) (2023-12-18)

### Bug Fixes

* **media-provider:** serialize error to be printed ([c5c40bd](https://github.com/microlinkhq/metascraper/commit/c5c40bd88c0fff2ec3125891cf730dba9845276e))

# [5.42.0](https://github.com/microlinkhq/metascraper/compare/v5.41.0...v5.42.0) (2023-12-18)

### Features

* add types for packages ([#677](https://github.com/microlinkhq/metascraper/issues/677)) ([8b8339c](https://github.com/microlinkhq/metascraper/commit/8b8339c4bf9793df17244d2ce7aacc7224540437)), closes [#676](https://github.com/microlinkhq/metascraper/issues/676)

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

### Features

* **logo-favicon:** granular control ([#667](https://github.com/microlinkhq/metascraper/issues/667)) ([5a22fc3](https://github.com/microlinkhq/metascraper/commit/5a22fc33f68b73d990bc7027baad03e138b50a69))

## [5.37.2](https://github.com/microlinkhq/metascraper/compare/v5.37.1...v5.37.2) (2023-09-18)

**Note:** Version bump only for package metascraper

## [5.37.1](https://github.com/microlinkhq/metascraper/compare/v5.37.0...v5.37.1) (2023-09-18)

### Bug Fixes

* **audio:** don't consider iframe referencing itself ([#663](https://github.com/microlinkhq/metascraper/issues/663)) ([134ec60](https://github.com/microlinkhq/metascraper/commit/134ec60adb29d415f4156059d8f576ce4294a9ab))

# [5.37.0](https://github.com/microlinkhq/metascraper/compare/v5.36.0...v5.37.0) (2023-08-30)

### Features

* **logo:** support filter method ([#659](https://github.com/microlinkhq/metascraper/issues/659)) ([b53b726](https://github.com/microlinkhq/metascraper/commit/b53b726528049a069079346bca66c309d093a276))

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

## [5.34.5](https://github.com/microlinkhq/metascraper/compare/v5.34.4...v5.34.5) (2023-05-05)

**Note:** Version bump only for package metascraper

## [5.34.4](https://github.com/microlinkhq/metascraper/compare/v5.34.3...v5.34.4) (2023-05-03)

**Note:** Version bump only for package metascraper

## [5.34.3](https://github.com/microlinkhq/metascraper/compare/v5.34.2...v5.34.3) (2023-04-24)

**Note:** Version bump only for package metascraper

## [5.34.2](https://github.com/microlinkhq/metascraper/compare/v5.34.1...v5.34.2) (2023-04-03)

### Bug Fixes

* **instagram:** metadata ([f7b9ca4](https://github.com/microlinkhq/metascraper/commit/f7b9ca41f9e7c009dae1b0ad33bdb7d4794af405))

## [5.34.1](https://github.com/microlinkhq/metascraper/compare/v5.34.0...v5.34.1) (2023-03-29)

**Note:** Version bump only for package metascraper

# [5.34.0](https://github.com/microlinkhq/metascraper/compare/v5.33.9...v5.34.0) (2023-03-11)

### Features

* **date:** add `datePublished` and `datemodified` support ([#374](https://github.com/microlinkhq/metascraper/issues/374)) ([d219b58](https://github.com/microlinkhq/metascraper/commit/d219b58015551cf5a051942e410fb840a189738d))

## [5.33.9](https://github.com/microlinkhq/metascraper/compare/v5.33.8...v5.33.9) (2023-03-09)

### Bug Fixes

* **media-provider:** ensure publisher is not a boolean ([#623](https://github.com/microlinkhq/metascraper/issues/623)) ([1a55af7](https://github.com/microlinkhq/metascraper/commit/1a55af7f07f20f75919c451264c0a01fdddfdb9f))

## [5.33.8](https://github.com/microlinkhq/metascraper/compare/v5.33.7...v5.33.8) (2023-02-07)

**Note:** Version bump only for package metascraper

## [5.33.7](https://github.com/microlinkhq/metascraper/compare/v5.33.6...v5.33.7) (2023-01-30)

**Note:** Version bump only for package metascraper

## [5.33.6](https://github.com/microlinkhq/metascraper/compare/v5.33.5...v5.33.6) (2023-01-27)

### Bug Fixes

* get tweet image when it's a tweet ([#617](https://github.com/microlinkhq/metascraper/issues/617)) ([f3540a6](https://github.com/microlinkhq/metascraper/commit/f3540a6f4a34e81a4724cdf78c51edfc2958b376))

## [5.33.5](https://github.com/microlinkhq/metascraper/compare/v5.33.4...v5.33.5) (2023-01-23)

**Note:** Version bump only for package metascraper

## [5.33.4](https://github.com/microlinkhq/metascraper/compare/v5.33.3...v5.33.4) (2023-01-09)

**Note:** Version bump only for package metascraper

## [5.33.3](https://github.com/microlinkhq/metascraper/compare/v5.33.2...v5.33.3) (2023-01-03)

**Note:** Version bump only for package metascraper

## [5.33.2](https://github.com/microlinkhq/metascraper/compare/v5.33.1...v5.33.2) (2023-01-02)

**Note:** Version bump only for package metascraper

## [5.33.1](https://github.com/microlinkhq/metascraper/compare/v5.33.0...v5.33.1) (2023-01-01)

### Bug Fixes

* **twitter:** check value exists ([#609](https://github.com/microlinkhq/metascraper/issues/609)) ([a8dafe7](https://github.com/microlinkhq/metascraper/commit/a8dafe79fd55c182501e4b0fe417f28d625e616b))

# [5.33.0](https://github.com/microlinkhq/metascraper/compare/v5.32.4...v5.33.0) (2023-01-01)

### Features

* add metascraper-twitter ([#608](https://github.com/microlinkhq/metascraper/issues/608)) ([075c0ab](https://github.com/microlinkhq/metascraper/commit/075c0ab1141f9104b21a3496c43fe5c6b3bf17c0)), closes [#260](https://github.com/microlinkhq/metascraper/issues/260)

## [5.32.4](https://github.com/microlinkhq/metascraper/compare/v5.32.3...v5.32.4) (2022-12-30)

### Bug Fixes

* **build:** install dependencies for contributors ([7e0dd8b](https://github.com/microlinkhq/metascraper/commit/7e0dd8b9440454e7470e3284ecee077d42bc7e41))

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

### Bug Fixes

* remove tldts import ([#597](https://github.com/microlinkhq/metascraper/issues/597)) ([be666e3](https://github.com/microlinkhq/metascraper/commit/be666e34962056d27c61ff455b053bdf8fda0a11))

## [5.31.2](https://github.com/microlinkhq/metascraper/compare/v5.31.1...v5.31.2) (2022-11-11)

### Bug Fixes

* bugs url ([24f318a](https://github.com/microlinkhq/metascraper/commit/24f318a74c9c6ae379a8f076bc3cbf6481ff0753))

### Performance Improvements

* avoid spread for initialization ([#592](https://github.com/microlinkhq/metascraper/issues/592)) ([0691a6d](https://github.com/microlinkhq/metascraper/commit/0691a6da881be2967493a843b61bad18c3d376b2))
* unify tldts ([#596](https://github.com/microlinkhq/metascraper/issues/596)) ([00a0633](https://github.com/microlinkhq/metascraper/commit/00a0633851bd87b1dcf27c0f0795cb85457eb409))

## [5.31.1](https://github.com/microlinkhq/metascraper/compare/v5.31.0...v5.31.1) (2022-09-24)

**Note:** Version bump only for package metascraper

# [5.31.0](https://github.com/microlinkhq/metascraper/compare/v5.30.4...v5.31.0) (2022-09-18)

### Features

* **metascraper-feed:** create new feed plugin ([#586](https://github.com/microlinkhq/metascraper/issues/586)) ([232a71f](https://github.com/microlinkhq/metascraper/commit/232a71f66e576416390e5ee7b528e19a79c82fe2))

## [5.30.4](https://github.com/microlinkhq/metascraper/compare/v5.30.3...v5.30.4) (2022-09-02)

**Note:** Version bump only for package metascraper

## [5.30.3](https://github.com/microlinkhq/metascraper/compare/v5.30.2...v5.30.3) (2022-08-22)

**Note:** Version bump only for package metascraper

## [5.30.2](https://github.com/microlinkhq/metascraper/compare/v5.30.1...v5.30.2) (2022-08-13)

**Note:** Version bump only for package metascraper

## [5.30.1](https://github.com/microlinkhq/metascraper/compare/v5.30.0...v5.30.1) (2022-08-05)

**Note:** Version bump only for package metascraper

# [5.30.0](https://github.com/microlinkhq/metascraper/compare/v5.29.18...v5.30.0) (2022-07-21)

### Features

* **manifest:** support data uris ([#572](https://github.com/microlinkhq/metascraper/issues/572)) ([91ce4aa](https://github.com/microlinkhq/metascraper/commit/91ce4aa4c6b94d51572a88567d600771c955bb94))

## [5.29.18](https://github.com/microlinkhq/metascraper/compare/v5.29.17...v5.29.18) (2022-07-20)

### Bug Fixes

* **types:** validateUrl is optional ([#571](https://github.com/microlinkhq/metascraper/issues/571)) ([f0156f1](https://github.com/microlinkhq/metascraper/commit/f0156f161b33a012534b58fcd65425e45fd443a8))

## [5.29.17](https://github.com/microlinkhq/metascraper/compare/v5.29.16...v5.29.17) (2022-07-20)

### Bug Fixes

* **audio:** only consider http urls ([#569](https://github.com/microlinkhq/metascraper/issues/569)) ([624a776](https://github.com/microlinkhq/metascraper/commit/624a776ad915ca580f01c11a42847c9b5f0fbaf9))

## [5.29.16](https://github.com/microlinkhq/metascraper/compare/v5.29.15...v5.29.16) (2022-07-18)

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

### Bug Fixes

* **telegram:** avoid non http iframe src ([#553](https://github.com/microlinkhq/metascraper/issues/553)) ([aa45d4d](https://github.com/microlinkhq/metascraper/commit/aa45d4d2678745b7a389efa190b7e81190584911))

## [5.29.9](https://github.com/microlinkhq/metascraper/compare/v5.29.8...v5.29.9) (2022-05-31)

**Note:** Version bump only for package metascraper

## [5.29.8](https://github.com/microlinkhq/metascraper/compare/v5.29.7...v5.29.8) (2022-05-29)

**Note:** Version bump only for package metascraper

## [5.29.7](https://github.com/microlinkhq/metascraper/compare/v5.29.6...v5.29.7) (2022-05-29)

**Note:** Version bump only for package metascraper

## [5.29.6](https://github.com/microlinkhq/metascraper/compare/v5.29.5...v5.29.6) (2022-05-24)

**Note:** Version bump only for package metascraper

## [5.29.5](https://github.com/microlinkhq/metascraper/compare/v5.29.4...v5.29.5) (2022-05-23)

**Note:** Version bump only for package metascraper

## [5.29.4](https://github.com/microlinkhq/metascraper/compare/v5.29.3...v5.29.4) (2022-04-18)

**Note:** Version bump only for package metascraper

## [5.29.3](https://github.com/microlinkhq/metascraper/compare/v5.29.2...v5.29.3) (2022-04-11)

**Note:** Version bump only for package metascraper

## [5.29.2](https://github.com/microlinkhq/metascraper/compare/v5.29.1...v5.29.2) (2022-04-10)

### Bug Fixes

* **media-provider:** tweet id without query parameters ([#531](https://github.com/microlinkhq/metascraper/issues/531)) ([8706d79](https://github.com/microlinkhq/metascraper/commit/8706d797e981c3717737997792a4bd52bac71de4))

## [5.29.1](https://github.com/microlinkhq/metascraper/compare/v5.29.0...v5.29.1) (2022-04-08)

**Note:** Version bump only for package metascraper

# [5.29.0](https://github.com/microlinkhq/metascraper/compare/v5.28.9...v5.29.0) (2022-04-03)

### Features

* **helpers:** add JSON-LD [@graph](https://github.com/graph) support ([#527](https://github.com/microlinkhq/metascraper/issues/527)) ([7604210](https://github.com/microlinkhq/metascraper/commit/7604210a33aa131a709c43a7c366bb798bf954f2))

## [5.28.9](https://github.com/microlinkhq/metascraper/compare/v5.28.8...v5.28.9) (2022-04-03)

**Note:** Version bump only for package metascraper

## [5.28.8](https://github.com/microlinkhq/metascraper/compare/v5.28.7...v5.28.8) (2022-04-03)

### Bug Fixes

* **clearbit:** call memoizer ([ffe1283](https://github.com/microlinkhq/metascraper/commit/ffe128369f262052ea6225930d8c494ee055b681))

## [5.28.7](https://github.com/microlinkhq/metascraper/compare/v5.28.6...v5.28.7) (2022-04-02)

**Note:** Version bump only for package metascraper

## [5.28.6](https://github.com/microlinkhq/metascraper/compare/v5.28.5...v5.28.6) (2022-03-30)

### Performance Improvements

* **spotify:** remove all key query parameters ([6f25f71](https://github.com/microlinkhq/metascraper/commit/6f25f712eb9789f9108983e3cbd6fceac5f3d431))

## [5.28.5](https://github.com/microlinkhq/metascraper/compare/v5.28.4...v5.28.5) (2022-03-30)

### Performance Improvements

* **spotify:** remove key query parameters ([#520](https://github.com/microlinkhq/metascraper/issues/520)) ([94e8680](https://github.com/microlinkhq/metascraper/commit/94e868031665010e304b53b5657a0330ba19b13c))

## [5.28.4](https://github.com/microlinkhq/metascraper/compare/v5.28.3...v5.28.4) (2022-03-28)

**Note:** Version bump only for package metascraper

## [5.28.3](https://github.com/microlinkhq/metascraper/compare/v5.28.2...v5.28.3) (2022-03-27)

### Bug Fixes

* **logo-favicon:** dedupe memoize key from input ([1e21849](https://github.com/microlinkhq/metascraper/commit/1e218490f8320a1457805efddb2615dbe62ec64d))

## [5.28.2](https://github.com/microlinkhq/metascraper/compare/v5.28.1...v5.28.2) (2022-03-27)

### Performance Improvements

* remove reachable-url when is not necessary ([#516](https://github.com/microlinkhq/metascraper/issues/516)) ([3e9f58d](https://github.com/microlinkhq/metascraper/commit/3e9f58dcb90dea7b3f15440d5a055b0744184c24))

## [5.28.1](https://github.com/microlinkhq/metascraper/compare/v5.28.0...v5.28.1) (2022-03-25)

**Note:** Version bump only for package metascraper

# [5.28.0](https://github.com/microlinkhq/metascraper/compare/v5.27.3...v5.28.0) (2022-03-25)

### Features

* **logo-favicon:** root domain resolution ([#514](https://github.com/microlinkhq/metascraper/issues/514)) ([98f806d](https://github.com/microlinkhq/metascraper/commit/98f806da015d87924c99045d2f8c408a188d9711))

## [5.27.3](https://github.com/microlinkhq/metascraper/compare/v5.27.2...v5.27.3) (2022-03-25)

**Note:** Version bump only for package metascraper

## [5.27.2](https://github.com/microlinkhq/metascraper/compare/v5.27.1...v5.27.2) (2022-03-24)

### Performance Improvements

* **logo-favicon:** memoize urls resolution ([#512](https://github.com/microlinkhq/metascraper/issues/512)) ([20e6c32](https://github.com/microlinkhq/metascraper/commit/20e6c32743e14a23a9982945999e3f2a587b3c98))

## [5.27.1](https://github.com/microlinkhq/metascraper/compare/v5.27.0...v5.27.1) (2022-03-24)

### Bug Fixes

* **logo-favicon:** start relative path with slash ([5d9e628](https://github.com/microlinkhq/metascraper/commit/5d9e628853c10c8f4dd494bfffe08266957deafa))

# [5.27.0](https://github.com/microlinkhq/metascraper/compare/v5.26.3...v5.27.0) (2022-03-23)

### Features

* unify `gotOpts` ([#507](https://github.com/microlinkhq/metascraper/issues/507)) ([e36306a](https://github.com/microlinkhq/metascraper/commit/e36306a9301963c7408cc1b08aaed692412b32c9))

## [5.26.3](https://github.com/microlinkhq/metascraper/compare/v5.26.2...v5.26.3) (2022-03-20)

**Note:** Version bump only for package metascraper

## [5.26.2](https://github.com/microlinkhq/metascraper/compare/v5.26.1...v5.26.2) (2022-03-18)

**Note:** Version bump only for package metascraper

## [5.26.1](https://github.com/microlinkhq/metascraper/compare/v5.26.0...v5.26.1) (2022-03-17)

### Bug Fixes

* **media-provider:** invert condition ([219b2a5](https://github.com/microlinkhq/metascraper/commit/219b2a5a8caeef77d15de0eee8fb9ddae88b026a))

# [5.26.0](https://github.com/microlinkhq/metascraper/compare/v5.25.8...v5.26.0) (2022-03-13)

### Bug Fixes

* **iframe:** strict comparison ([#502](https://github.com/microlinkhq/metascraper/issues/502)) ([1ae08c4](https://github.com/microlinkhq/metascraper/commit/1ae08c429805b5559592b6aa51021fb078ab53d8))

### Features

* **readability:** add lang detection ([910589e](https://github.com/microlinkhq/metascraper/commit/910589eeb977804125d9600f8d7364d9c636ede8))

## [5.25.8](https://github.com/microlinkhq/metascraper/compare/v5.25.7...v5.25.8) (2022-02-01)

### Bug Fixes

* **manifest:** ensure at least one icon is present ([dc7e346](https://github.com/microlinkhq/metascraper/commit/dc7e346bca7f46e6eac179a79dbc5522c697501b))

## [5.25.7](https://github.com/microlinkhq/metascraper/compare/v5.25.6...v5.25.7) (2022-01-04)

**Note:** Version bump only for package metascraper

## [5.25.6](https://github.com/microlinkhq/metascraper/compare/v5.25.5...v5.25.6) (2021-12-28)

**Note:** Version bump only for package metascraper

## [5.25.5](https://github.com/microlinkhq/metascraper/compare/v5.25.4...v5.25.5) (2021-12-07)

**Note:** Version bump only for package metascraper

## [5.25.4](https://github.com/microlinkhq/metascraper/compare/v5.25.3...v5.25.4) (2021-12-01)

**Note:** Version bump only for package metascraper

## [5.25.3](https://github.com/microlinkhq/metascraper/compare/v5.25.2...v5.25.3) (2021-11-24)

**Note:** Version bump only for package metascraper

## [5.25.2](https://github.com/microlinkhq/metascraper/compare/v5.25.1...v5.25.2) (2021-11-19)

**Note:** Version bump only for package metascraper

## [5.25.1](https://github.com/microlinkhq/metascraper/compare/v5.25.0...v5.25.1) (2021-11-15)

### Bug Fixes

* sort ([ad04568](https://github.com/microlinkhq/metascraper/commit/ad04568fcdae1e52bcecf09c00b7a4ba99b28f23))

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

## [5.24.5](https://github.com/microlinkhq/metascraper/compare/v5.24.4...v5.24.5) (2021-09-02)

**Note:** Version bump only for package metascraper

## [5.24.4](https://github.com/microlinkhq/metascraper/compare/v5.24.3...v5.24.4) (2021-09-01)

**Note:** Version bump only for package metascraper

## [5.24.3](https://github.com/microlinkhq/metascraper/compare/v5.24.2...v5.24.3) (2021-08-19)

### Bug Fixes

* avoid returns a boolean ([c492848](https://github.com/microlinkhq/metascraper/commit/c4928487d8068f23442e293713b478e22432eb90))

## [5.24.2](https://github.com/microlinkhq/metascraper/compare/v5.24.1...v5.24.2) (2021-08-16)

**Note:** Version bump only for package metascraper

## [5.24.1](https://github.com/microlinkhq/metascraper/compare/v5.24.0...v5.24.1) (2021-08-09)

**Note:** Version bump only for package metascraper

# [5.24.0](https://github.com/microlinkhq/metascraper/compare/v5.23.3...v5.24.0) (2021-08-02)

### Features

* avoid null ([#441](https://github.com/microlinkhq/metascraper/issues/441)) ([bc18f7e](https://github.com/microlinkhq/metascraper/commit/bc18f7e62499d5328843f589b772d5d0c4d767be))

## [5.23.3](https://github.com/microlinkhq/metascraper/compare/v5.23.2...v5.23.3) (2021-08-01)

**Note:** Version bump only for package metascraper

## [5.23.2](https://github.com/microlinkhq/metascraper/compare/v5.23.1...v5.23.2) (2021-08-01)

**Note:** Version bump only for package metascraper

## [5.23.1](https://github.com/microlinkhq/metascraper/compare/v5.23.0...v5.23.1) (2021-07-27)

### Bug Fixes

* pass titleize options ([a13bde5](https://github.com/microlinkhq/metascraper/commit/a13bde5434cf37fc99c1a8dc86acbe8c97fae5dc))

# [5.23.0](https://github.com/microlinkhq/metascraper/compare/v5.22.11...v5.23.0) (2021-07-26)

### Features

* **helper:** add number validator ([#435](https://github.com/microlinkhq/metascraper/issues/435)) ([5b0e6ba](https://github.com/microlinkhq/metascraper/commit/5b0e6bad6a82dc118768d8986c05dbf6544cef1d))

## [5.22.11](https://github.com/microlinkhq/metascraper/compare/v5.22.10...v5.22.11) (2021-07-19)

**Note:** Version bump only for package metascraper

## [5.22.10](https://github.com/microlinkhq/metascraper/compare/v5.22.9...v5.22.10) (2021-07-11)

### Bug Fixes

* **favicon-logo:** avoid wide images ([3bfec5d](https://github.com/microlinkhq/metascraper/commit/3bfec5d39b896bfd8c6b1551389304912106b37b))

## [5.22.9](https://github.com/microlinkhq/metascraper/compare/v5.22.8...v5.22.9) (2021-07-11)

### Bug Fixes

* memoize-one ESM ([309633f](https://github.com/microlinkhq/metascraper/commit/309633fc33b1e025d3bc5c4c5503735d057885db)), closes [#432](https://github.com/microlinkhq/metascraper/issues/432)

## [5.22.8](https://github.com/microlinkhq/metascraper/compare/v5.22.7...v5.22.8) (2021-07-10)

**Note:** Version bump only for package metascraper

## [5.22.7](https://github.com/microlinkhq/metascraper/compare/v5.22.6...v5.22.7) (2021-07-08)

**Note:** Version bump only for package metascraper

## [5.22.6](https://github.com/microlinkhq/metascraper/compare/v5.22.5...v5.22.6) (2021-06-30)

**Note:** Version bump only for package metascraper

## [5.22.5](https://github.com/microlinkhq/metascraper/compare/v5.22.4...v5.22.5) (2021-06-29)

### Performance Improvements

* **audio:** ensure href is present ([52d8598](https://github.com/microlinkhq/metascraper/commit/52d8598415802e92e10fcdffc4bc21aa28a640ea))

## [5.22.4](https://github.com/microlinkhq/metascraper/compare/v5.22.3...v5.22.4) (2021-06-27)

**Note:** Version bump only for package metascraper

## [5.22.3](https://github.com/microlinkhq/metascraper/compare/v5.22.2...v5.22.3) (2021-06-25)

**Note:** Version bump only for package metascraper

## [5.22.2](https://github.com/microlinkhq/metascraper/compare/v5.22.1...v5.22.2) (2021-06-23)

**Note:** Version bump only for package metascraper

## [5.22.1](https://github.com/microlinkhq/metascraper/compare/v5.22.0...v5.22.1) (2021-06-09)

**Note:** Version bump only for package metascraper

# [5.22.0](https://github.com/microlinkhq/metascraper/compare/v5.21.10...v5.22.0) (2021-05-31)

### Bug Fixes

* getAuthor default options ([1ffc1d4](https://github.com/microlinkhq/metascraper/commit/1ffc1d40168fb3ae063fb441127b2b3ffc269bb9))
* pass author helper options ([5b8faf9](https://github.com/microlinkhq/metascraper/commit/5b8faf9c763ea52cad3e3994641b25d49af1640f))

### Features

* add instagram integration ([#419](https://github.com/microlinkhq/metascraper/issues/419)) ([b5228e1](https://github.com/microlinkhq/metascraper/commit/b5228e1ff5981dfac12629d669d2a6ceb2302f59))

## [5.21.10](https://github.com/microlinkhq/metascraper/compare/v5.21.9...v5.21.10) (2021-05-24)

**Note:** Version bump only for package metascraper

## [5.21.9](https://github.com/microlinkhq/metascraper/compare/v5.21.8...v5.21.9) (2021-05-21)

### Bug Fixes

* **author:** be sure byline rule is not a date ([#410](https://github.com/microlinkhq/metascraper/issues/410)) ([c8c035d](https://github.com/microlinkhq/metascraper/commit/c8c035d361508551bfe3637ac43bde69ad63371c)), closes [#408](https://github.com/microlinkhq/metascraper/issues/408)
* **helpers:** JSON+LD detects number pproperly ([#409](https://github.com/microlinkhq/metascraper/issues/409)) ([8f4a174](https://github.com/microlinkhq/metascraper/commit/8f4a17402acad2595208df355f3a0eec99ec2d24))

## [5.21.8](https://github.com/microlinkhq/metascraper/compare/v5.21.7...v5.21.8) (2021-04-26)

**Note:** Version bump only for package metascraper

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

## [5.21.1](https://github.com/microlinkhq/metascraper/compare/v5.21.0...v5.21.1) (2021-03-10)

**Note:** Version bump only for package metascraper

# [5.21.0](https://github.com/microlinkhq/metascraper/compare/v5.20.0...v5.21.0) (2021-03-10)

### Bug Fixes

* property author is not valid ([#384](https://github.com/microlinkhq/metascraper/issues/384)) ([8036930](https://github.com/microlinkhq/metascraper/commit/8036930fd4c202b9b75b2f5e0f4edb7c7cd741d4))
* use name instead of property ([#383](https://github.com/microlinkhq/metascraper/issues/383)) ([4e636ae](https://github.com/microlinkhq/metascraper/commit/4e636ae12c66ab789484aa47d4ff4bace2a598ba))

### Features

* add twitter property support ([#385](https://github.com/microlinkhq/metascraper/issues/385)) ([5201ede](https://github.com/microlinkhq/metascraper/commit/5201edecf2f707562d960f9762f389cf7f15cbc5))

# [5.20.0](https://github.com/microlinkhq/metascraper/compare/v5.19.2...v5.20.0) (2021-03-08)

### Bug Fixes

* markup issue ([4508d2e](https://github.com/microlinkhq/metascraper/commit/4508d2ec20ff0e36ce9ed95893b7e4cd38269c6d))

### Features

* add support for meta name & twitter:player video urls ([#379](https://github.com/microlinkhq/metascraper/issues/379)) ([acd8cc7](https://github.com/microlinkhq/metascraper/commit/acd8cc76e8233556f3017c5839172392a018b160))

## [5.19.2](https://github.com/microlinkhq/metascraper/compare/v5.19.1...v5.19.2) (2021-03-03)

**Note:** Version bump only for package metascraper

## [5.19.1](https://github.com/microlinkhq/metascraper/compare/v5.19.0...v5.19.1) (2021-02-28)

**Note:** Version bump only for package metascraper

# [5.19.0](https://github.com/microlinkhq/metascraper/compare/v5.18.12...v5.19.0) (2021-02-24)

**Note:** Version bump only for package metascraper

## [5.18.12](https://github.com/microlinkhq/metascraper/compare/v5.18.11...v5.18.12) (2021-02-22)

### Bug Fixes

* ensure iframe is present ([b4c68c1](https://github.com/microlinkhq/metascraper/commit/b4c68c1c5d55e533f8d6bd33fd3f621a88f98021))

## [5.18.11](https://github.com/microlinkhq/metascraper/compare/v5.18.10...v5.18.11) (2021-02-22)

### Bug Fixes

* ensure to process only telegram urls ([215bf2d](https://github.com/microlinkhq/metascraper/commit/215bf2d0fa3b4ad2792aee66c5927eb72f7330cd))

## [5.18.10](https://github.com/microlinkhq/metascraper/compare/v5.18.9...v5.18.10) (2021-02-22)

**Note:** Version bump only for package metascraper

## [5.18.9](https://github.com/microlinkhq/metascraper/compare/v5.18.8...v5.18.9) (2021-02-21)

**Note:** Version bump only for package metascraper

## [5.18.8](https://github.com/microlinkhq/metascraper/compare/v5.18.7...v5.18.8) (2021-02-18)

**Note:** Version bump only for package metascraper

## [5.18.7](https://github.com/microlinkhq/metascraper/compare/v5.18.6...v5.18.7) (2021-02-18)

**Note:** Version bump only for package metascraper

## [5.18.6](https://github.com/microlinkhq/metascraper/compare/v5.18.5...v5.18.6) (2021-02-18)

**Note:** Version bump only for package metascraper

## [5.18.5](https://github.com/microlinkhq/metascraper/compare/v5.18.4...v5.18.5) (2021-02-17)

### Bug Fixes

* handle normalize url error ([d15d765](https://github.com/microlinkhq/metascraper/commit/d15d765d16d51e1f82cbcc4eeaf13f233bfdafd7))

## [5.18.4](https://github.com/microlinkhq/metascraper/compare/v5.18.3...v5.18.4) (2021-02-16)

**Note:** Version bump only for package metascraper

## [5.18.3](https://github.com/microlinkhq/metascraper/compare/v5.18.2...v5.18.3) (2021-02-11)

### Bug Fixes

* interface ([676fd08](https://github.com/microlinkhq/metascraper/commit/676fd08953cb7fdb0bf4ab8e1d46f04a6cef3dde))

## [5.18.2](https://github.com/microlinkhq/metascraper/compare/v5.18.1...v5.18.2) (2021-02-10)

### Bug Fixes

* ensure iframe src is absolute ([#367](https://github.com/microlinkhq/metascraper/issues/367)) ([e1dfb17](https://github.com/microlinkhq/metascraper/commit/e1dfb1726f7a20c62e5bbec0daef0bb718804a12))

## [5.18.1](https://github.com/microlinkhq/metascraper/compare/v5.18.0...v5.18.1) (2021-02-07)

**Note:** Version bump only for package metascraper

# [5.18.0](https://github.com/microlinkhq/metascraper/compare/v5.17.0...v5.18.0) (2021-02-06)

### Bug Fixes

* delete settings.json ([170e23b](https://github.com/microlinkhq/metascraper/commit/170e23b46be3a23cfbcc9dd7dd1337bd1e38a1ec))
* don't wait when there are no iframes ([d1641db](https://github.com/microlinkhq/metascraper/commit/d1641db702da0d487661a1393f6936f35fd824c0))

### Features

* **audio:** pull download link from iframe ([30375da](https://github.com/microlinkhq/metascraper/commit/30375da010927cfe7e06949f92ea5a4154e024a2))
* **audio:** run all audio rules on subframes ([0819fb4](https://github.com/microlinkhq/metascraper/commit/0819fb4c3ab820519466c715d87567c3ad627f1b))

# [5.17.0](https://github.com/microlinkhq/metascraper/compare/v5.16.16...v5.17.0) (2021-01-30)

### Features

* **audio/video:** add support for ld+json contentUrl property ([#355](https://github.com/microlinkhq/metascraper/issues/355)) ([eb17d3e](https://github.com/microlinkhq/metascraper/commit/eb17d3e391af0aeda9d43bb23d4cfefc0ecfbc59))

## [5.16.16](https://github.com/microlinkhq/metascraper/compare/v5.16.15...v5.16.16) (2021-01-26)

### Bug Fixes

* ensure whitespace after by ([1aaa860](https://github.com/microlinkhq/metascraper/commit/1aaa86010503403a704c89b1586f293dbc6bc0fe)), closes [#352](https://github.com/microlinkhq/metascraper/issues/352)

## [5.16.15](https://github.com/microlinkhq/metascraper/compare/v5.16.14...v5.16.15) (2021-01-25)

**Note:** Version bump only for package metascraper

## [5.16.14](https://github.com/microlinkhq/metascraper/compare/v5.16.13...v5.16.14) (2021-01-20)

### Bug Fixes

* add mpga audio extension ([#348](https://github.com/microlinkhq/metascraper/issues/348)) ([087e2de](https://github.com/microlinkhq/metascraper/commit/087e2de3c14c265658c0d8de0433b7b9a4da7571)), closes [#345](https://github.com/microlinkhq/metascraper/issues/345)

## [5.16.13](https://github.com/microlinkhq/metascraper/compare/v5.16.12...v5.16.13) (2021-01-11)

### Bug Fixes

* **helpers:** safe way to get a WHATWG URL ([8c45f54](https://github.com/microlinkhq/metascraper/commit/8c45f54cc28454ef69beb09e22a9ce75c92e6285))

## [5.16.12](https://github.com/microlinkhq/metascraper/compare/v5.16.11...v5.16.12) (2021-01-11)

**Note:** Version bump only for package metascraper

## [5.16.11](https://github.com/microlinkhq/metascraper/compare/v5.16.10...v5.16.11) (2021-01-10)

### Bug Fixes

* **iframe:** ensure oembed url is absolute ([#342](https://github.com/microlinkhq/metascraper/issues/342)) ([31d4a50](https://github.com/microlinkhq/metascraper/commit/31d4a50a32f0663c809ac413423701f5b977e844))

## [5.16.10](https://github.com/microlinkhq/metascraper/compare/v5.16.9...v5.16.10) (2021-01-08)

### Bug Fixes

* preinstall → postinstall ([2d9f5f6](https://github.com/microlinkhq/metascraper/commit/2d9f5f690e25b13253e800c29f04ebb55a67f1b5))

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

## [5.16.4](https://github.com/microlinkhq/metascraper/compare/v5.16.3...v5.16.4) (2020-12-29)

### Bug Fixes

* ensure to handle malformed HTML ([170cd6a](https://github.com/microlinkhq/metascraper/commit/170cd6ae12645b4cec35b12cf4759573f2683dab))

## [5.16.3](https://github.com/microlinkhq/metascraper/compare/v5.16.2...v5.16.3) (2020-12-28)

### Bug Fixes

* package link reference ([802e629](https://github.com/microlinkhq/metascraper/commit/802e629352affd0c660d970be8728b2542d2a61f)), closes [#335](https://github.com/microlinkhq/metascraper/issues/335)

## [5.16.2](https://github.com/microlinkhq/metascraper/compare/v5.16.1...v5.16.2) (2020-12-24)

**Note:** Version bump only for package metascraper

## [5.16.1](https://github.com/microlinkhq/metascraper/compare/v5.16.0...v5.16.1) (2020-12-23)

**Note:** Version bump only for package metascraper

# [5.16.0](https://github.com/microlinkhq/metascraper/compare/v5.15.4...v5.16.0) (2020-12-22)

**Note:** Version bump only for package metascraper

## [5.15.4](https://github.com/microlinkhq/metascraper/compare/v5.15.3...v5.15.4) (2020-12-17)

**Note:** Version bump only for package metascraper

## [5.15.3](https://github.com/microlinkhq/metascraper/compare/v5.15.2...v5.15.3) (2020-12-17)

**Note:** Version bump only for package metascraper

## [5.15.2](https://github.com/microlinkhq/metascraper/compare/v5.15.1...v5.15.2) (2020-12-09)

### Bug Fixes

* reporter ([a5128ba](https://github.com/microlinkhq/metascraper/commit/a5128ba860ac53e1da1beaabed3a19161577d99a))

## [5.15.1](https://github.com/microlinkhq/metascraper/compare/v5.15.0...v5.15.1) (2020-12-03)

**Note:** Version bump only for package metascraper

# [5.15.0](https://github.com/microlinkhq/metascraper/compare/v5.14.27...v5.15.0) (2020-12-03)

### Bug Fixes

* memoize resolver function ([#326](https://github.com/microlinkhq/metascraper/issues/326)) ([b0ea8b8](https://github.com/microlinkhq/metascraper/commit/b0ea8b80aa4c6dbabc1ad91776911ac21ebe94c7))

### Features

* add telegram integration ([78dcdab](https://github.com/microlinkhq/metascraper/commit/78dcdaba1572115e8265dbcc4e5df59628115330))

## [5.14.27](https://github.com/microlinkhq/metascraper/compare/v5.14.26...v5.14.27) (2020-11-30)

### Bug Fixes

* use a specific prop for retrieving iframe values ([a8fa896](https://github.com/microlinkhq/metascraper/commit/a8fa896760bd86351ce5f817e81f25f6c08ebdeb))

## [5.14.26](https://github.com/microlinkhq/metascraper/compare/v5.14.25...v5.14.26) (2020-11-29)

**Note:** Version bump only for package metascraper

## [5.14.25](https://github.com/microlinkhq/metascraper/compare/v5.14.24...v5.14.25) (2020-11-28)

**Note:** Version bump only for package metascraper

## [5.14.24](https://github.com/microlinkhq/metascraper/compare/v5.14.23...v5.14.24) (2020-11-17)

**Note:** Version bump only for package metascraper

## [5.14.23](https://github.com/microlinkhq/metascraper/compare/v5.14.22...v5.14.23) (2020-11-10)

**Note:** Version bump only for package metascraper

## [5.14.22](https://github.com/microlinkhq/metascraper/compare/v5.14.21...v5.14.22) (2020-11-10)

**Note:** Version bump only for package metascraper

## [5.14.21](https://github.com/microlinkhq/metascraper/compare/v5.14.20...v5.14.21) (2020-11-10)

**Note:** Version bump only for package metascraper

## [5.14.20](https://github.com/microlinkhq/metascraper/compare/v5.14.19...v5.14.20) (2020-11-01)

**Note:** Version bump only for package metascraper

## [5.14.19](https://github.com/microlinkhq/metascraper/compare/v5.14.18...v5.14.19) (2020-10-21)

**Note:** Version bump only for package metascraper

## [5.14.18](https://github.com/microlinkhq/metascraper/compare/v5.14.17...v5.14.18) (2020-10-21)

**Note:** Version bump only for package metascraper

## [5.14.17](https://github.com/microlinkhq/metascraper/compare/v5.14.16...v5.14.17) (2020-10-14)

### Bug Fixes

* require old dependency ([c276529](https://github.com/microlinkhq/metascraper/commit/c276529a537b59cc6f0bc9dbd8b27ba5c1d40c62)), closes [#317](https://github.com/microlinkhq/metascraper/issues/317)

## [5.14.16](https://github.com/microlinkhq/metascraper/compare/v5.14.15...v5.14.16) (2020-10-13)

**Note:** Version bump only for package metascraper

## [5.14.15](https://github.com/microlinkhq/metascraper/compare/v5.14.14...v5.14.15) (2020-10-12)

**Note:** Version bump only for package metascraper

## [5.14.14](https://github.com/microlinkhq/metascraper/compare/v5.14.13...v5.14.14) (2020-09-29)

**Note:** Version bump only for package metascraper

## [5.14.13](https://github.com/microlinkhq/metascraper/compare/v5.14.12...v5.14.13) (2020-09-20)

**Note:** Version bump only for package metascraper

## [5.14.12](https://github.com/microlinkhq/metascraper/compare/v5.14.11...v5.14.12) (2020-09-18)

### Bug Fixes

* ensure to accept urls with parens ([#308](https://github.com/microlinkhq/metascraper/issues/308)) ([6f1a027](https://github.com/microlinkhq/metascraper/commit/6f1a02788d5e169f0ea073593bf2597d69c7b791)), closes [#307](https://github.com/microlinkhq/metascraper/issues/307)
* update flag ([b5f795b](https://github.com/microlinkhq/metascraper/commit/b5f795bb502978d6e85db321843f131c5c43a9dc))

## [5.14.11](https://github.com/microlinkhq/metascraper/compare/v5.14.10...v5.14.11) (2020-09-15)

**Note:** Version bump only for package metascraper

## [5.14.10](https://github.com/microlinkhq/metascraper/compare/v5.14.9...v5.14.10) (2020-09-04)

**Note:** Version bump only for package metascraper

## [5.14.9](https://github.com/microlinkhq/metascraper/compare/v5.14.8...v5.14.9) (2020-09-04)

**Note:** Version bump only for package metascraper

## [5.14.8](https://github.com/microlinkhq/metascraper/compare/v5.14.7...v5.14.8) (2020-09-01)

**Note:** Version bump only for package metascraper

## [5.14.7](https://github.com/microlinkhq/metascraper/compare/v5.14.6...v5.14.7) (2020-08-31)

**Note:** Version bump only for package metascraper

## [5.14.6](https://github.com/microlinkhq/metascraper/compare/v5.14.5...v5.14.6) (2020-08-25)

**Note:** Version bump only for package metascraper

## [5.14.5](https://github.com/microlinkhq/metascraper/compare/v5.14.4...v5.14.5) (2020-08-25)

**Note:** Version bump only for package metascraper

## [5.14.4](https://github.com/microlinkhq/metascraper/compare/v5.14.3...v5.14.4) (2020-08-20)

### Bug Fixes

* Use url-regex-safe to fix url-regex vulnerability ([#297](https://github.com/microlinkhq/metascraper/issues/297)) ([157ef61](https://github.com/microlinkhq/metascraper/commit/157ef61146b9b72feeaef8004bf60e9e754f28e8))

## [5.14.3](https://github.com/microlinkhq/metascraper/compare/v5.14.2...v5.14.3) (2020-08-18)

**Note:** Version bump only for package metascraper

## [5.14.2](https://github.com/microlinkhq/metascraper/compare/v5.14.1...v5.14.2) (2020-08-10)

### Bug Fixes

* ensure to parse timestamp dates ([#295](https://github.com/microlinkhq/metascraper/issues/295)) ([7b1c9db](https://github.com/microlinkhq/metascraper/commit/7b1c9dbb7ca3d193673f5c723e3052f760b7bab3))

## [5.14.1](https://github.com/microlinkhq/metascraper/compare/v5.14.0...v5.14.1) (2020-08-06)

### Bug Fixes

* interface ([0394a4d](https://github.com/microlinkhq/metascraper/commit/0394a4d1f34eb4fceaa1239d830befa6705fd8f1))
* package reference ([1cf26ff](https://github.com/microlinkhq/metascraper/commit/1cf26ff8f5af7f051b11091a96a9c6522fd86986))

# [5.14.0](https://github.com/microlinkhq/metascraper/compare/v5.13.2...v5.14.0) (2020-08-04)

### Features

* add spotify episode support ([b5bc508](https://github.com/microlinkhq/metascraper/commit/b5bc5083cbbd5507a7f428c41a1fac1ba48276d9))

## [5.13.2](https://github.com/microlinkhq/metascraper/compare/v5.13.1...v5.13.2) (2020-08-03)

**Note:** Version bump only for package metascraper

## [5.13.1](https://github.com/microlinkhq/metascraper/compare/v5.13.0...v5.13.1) (2020-07-28)

**Note:** Version bump only for package metascraper

# [5.13.0](https://github.com/microlinkhq/metascraper/compare/v5.12.20...v5.13.0) (2020-07-20)

### Features

* change .getProxy interface ([1901fa4](https://github.com/microlinkhq/metascraper/commit/1901fa4375609a94e216843d9dc0749b5fd0692c))

## [5.12.20](https://github.com/microlinkhq/metascraper/compare/v5.12.19...v5.12.20) (2020-07-20)

**Note:** Version bump only for package metascraper

## [5.12.19](https://github.com/microlinkhq/metascraper/compare/v5.12.18...v5.12.19) (2020-07-20)

**Note:** Version bump only for package metascraper

## [5.12.18](https://github.com/microlinkhq/metascraper/compare/v5.12.17...v5.12.18) (2020-07-17)

**Note:** Version bump only for package metascraper

## [5.12.17](https://github.com/microlinkhq/metascraper/compare/v5.12.16...v5.12.17) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.16](https://github.com/microlinkhq/metascraper/compare/v5.12.15...v5.12.16) (2020-07-08)

### Reverts

* Revert "fix: use chrono english parsing" ([dbf5a19](https://github.com/microlinkhq/metascraper/commit/dbf5a19e7fbf74813314d49d1c3a9ee436d8613d))

## [5.12.15](https://github.com/microlinkhq/metascraper/compare/v5.12.14...v5.12.15) (2020-07-08)

### Bug Fixes

* use chrono english parsing ([692e5ca](https://github.com/microlinkhq/metascraper/commit/692e5ca3f27dbfd9913d3f1fa68bdc3bb8b8d270))

## [5.12.14](https://github.com/microlinkhq/metascraper/compare/v5.12.13...v5.12.14) (2020-07-08)

**Note:** Version bump only for package metascraper

## [5.12.13](https://github.com/microlinkhq/metascraper/compare/v5.12.12...v5.12.13) (2020-07-05)

### Bug Fixes

* handle null urls ([fdbec2d](https://github.com/microlinkhq/metascraper/commit/fdbec2db80d63122df7b950d749d23a9b7aa9192))

## [5.12.12](https://github.com/microlinkhq/metascraper/compare/v5.12.11...v5.12.12) (2020-07-04)

**Note:** Version bump only for package metascraper

## [5.12.11](https://github.com/microlinkhq/metascraper/compare/v5.12.10...v5.12.11) (2020-07-04)

**Note:** Version bump only for package metascraper

## [5.12.10](https://github.com/microlinkhq/metascraper/compare/v5.12.9...v5.12.10) (2020-07-02)

### Bug Fixes

* ensure keys are lowercase ([50d9d49](https://github.com/microlinkhq/metascraper/commit/50d9d4906d07228cbe13066263e18a69cf69dd60))

## [5.12.9](https://github.com/microlinkhq/metascraper/compare/v5.12.8...v5.12.9) (2020-06-29)

**Note:** Version bump only for package metascraper

## [5.12.8](https://github.com/microlinkhq/metascraper/compare/v5.12.7...v5.12.8) (2020-06-24)

**Note:** Version bump only for package metascraper

## [5.12.7](https://github.com/microlinkhq/metascraper/compare/v5.12.6...v5.12.7) (2020-06-23)

### Bug Fixes

* setup a default timeout ([fb5809f](https://github.com/microlinkhq/metascraper/commit/fb5809fc74c4905346c531e413f09b581e85b97a)), closes [#280](https://github.com/microlinkhq/metascraper/issues/280)

## [5.12.6](https://github.com/microlinkhq/metascraper/compare/v5.12.5...v5.12.6) (2020-06-15)

**Note:** Version bump only for package metascraper

## [5.12.5](https://github.com/microlinkhq/metascraper/compare/v5.12.4...v5.12.5) (2020-06-14)

**Note:** Version bump only for package metascraper

## [5.12.4](https://github.com/microlinkhq/metascraper/compare/v5.12.3...v5.12.4) (2020-06-12)

**Note:** Version bump only for package metascraper

## [5.12.3](https://github.com/microlinkhq/metascraper/compare/v5.12.2...v5.12.3) (2020-06-12)

**Note:** Version bump only for package metascraper

## [5.12.2](https://github.com/microlinkhq/metascraper/compare/v5.12.1...v5.12.2) (2020-06-12)

**Note:** Version bump only for package metascraper

## [5.12.1](https://github.com/microlinkhq/metascraper/compare/v5.12.0...v5.12.1) (2020-06-12)

**Note:** Version bump only for package metascraper

# [5.12.0](https://github.com/microlinkhq/metascraper/compare/v5.11.22...v5.12.0) (2020-06-10)

### Features

* improve proxy capabilities ([#277](https://github.com/microlinkhq/metascraper/issues/277)) ([55c688c](https://github.com/microlinkhq/metascraper/commit/55c688cc8b5a285a428c6105b8af4b1f74c97b5b))

## [5.11.22](https://github.com/microlinkhq/metascraper/compare/v5.11.21...v5.11.22) (2020-06-06)

**Note:** Version bump only for package metascraper

## [5.11.21](https://github.com/microlinkhq/metascraper/compare/v5.11.20...v5.11.21) (2020-06-06)

### Bug Fixes

* .isUrl for relative URLs ([4590fdf](https://github.com/microlinkhq/metascraper/commit/4590fdf48eec95cb01082a7232104a4c5e90e2f9))

## [5.11.20](https://github.com/microlinkhq/metascraper/compare/v5.11.19...v5.11.20) (2020-06-06)

**Note:** Version bump only for package metascraper

## [5.11.19](https://github.com/microlinkhq/metascraper/compare/v5.11.18...v5.11.19) (2020-06-01)

**Note:** Version bump only for package metascraper

## [5.11.18](https://github.com/microlinkhq/metascraper/compare/v5.11.17...v5.11.18) (2020-05-31)

**Note:** Version bump only for package metascraper

## [5.11.17](https://github.com/microlinkhq/metascraper/compare/v5.11.16...v5.11.17) (2020-05-31)

**Note:** Version bump only for package metascraper

## [5.11.16](https://github.com/microlinkhq/metascraper/compare/v5.11.15...v5.11.16) (2020-05-30)

**Note:** Version bump only for package metascraper

## [5.11.15](https://github.com/microlinkhq/metascraper/compare/v5.11.14...v5.11.15) (2020-05-30)

**Note:** Version bump only for package metascraper

## [5.11.14](https://github.com/microlinkhq/metascraper/compare/v5.11.13...v5.11.14) (2020-05-24)

### Bug Fixes

* consider NaN as falsy value ([bec5c10](https://github.com/microlinkhq/metascraper/commit/bec5c10d59563b39272004be1f9242d2417cd846))

## [5.11.13](https://github.com/microlinkhq/metascraper/compare/v5.11.12...v5.11.13) (2020-05-08)

### Bug Fixes

* agent interface ([b3f899c](https://github.com/microlinkhq/metascraper/commit/b3f899c9ba158ca0cc17808c97ba20982c211b69))

## [5.11.12](https://github.com/microlinkhq/metascraper/compare/v5.11.11...v5.11.12) (2020-05-04)

**Note:** Version bump only for package metascraper

## [5.11.11](https://github.com/microlinkhq/metascraper/compare/v5.11.10...v5.11.11) (2020-04-30)

**Note:** Version bump only for package metascraper

## [5.11.10](https://github.com/microlinkhq/metascraper/compare/v5.11.9...v5.11.10) (2020-04-27)

### Bug Fixes

* identation ([a90843a](https://github.com/microlinkhq/metascraper/commit/a90843a4530c71aea61319b473af2ca271c9cae4))

## [5.11.9](https://github.com/microlinkhq/metascraper/compare/v5.11.8...v5.11.9) (2020-04-14)

**Note:** Version bump only for package metascraper

## [5.11.8](https://github.com/microlinkhq/metascraper/compare/v5.11.7...v5.11.8) (2020-04-04)

**Note:** Version bump only for package metascraper

## [5.11.7](https://github.com/microlinkhq/metascraper/compare/v5.11.6...v5.11.7) (2020-03-19)

**Note:** Version bump only for package metascraper

## [5.11.6](https://github.com/microlinkhq/metascraper/compare/v5.11.5...v5.11.6) (2020-03-05)

### Bug Fixes

* resolve memoize-one esm ([f0d2d5e](https://github.com/microlinkhq/metascraper/commit/f0d2d5e469f8775d155509bd5b264aaae3a5018b))

## [5.11.5](https://github.com/microlinkhq/metascraper/compare/v5.11.4...v5.11.5) (2020-03-01)

**Note:** Version bump only for package metascraper

## [5.11.4](https://github.com/microlinkhq/metascraper/compare/v5.11.3...v5.11.4) (2020-02-21)

**Note:** Version bump only for package metascraper

## [5.11.3](https://github.com/microlinkhq/metascraper/compare/v5.11.2...v5.11.3) (2020-02-17)

### Bug Fixes

* avoid to reuse virtual console ([eec0404](https://github.com/microlinkhq/metascraper/commit/eec04045cc8ff3cff19a4786be39864b88d1e1a4))

## [5.11.2](https://github.com/microlinkhq/metascraper/compare/v5.11.1...v5.11.2) (2020-02-17)

**Note:** Version bump only for package metascraper

## [5.11.1](https://github.com/microlinkhq/metascraper/compare/v5.11.0...v5.11.1) (2020-02-13)

**Note:** Version bump only for package metascraper

# [5.11.0](https://github.com/microlinkhq/metascraper/compare/v5.10.7...v5.11.0) (2020-02-02)

### Bug Fixes

* get statusCode from response ([a07cb68](https://github.com/microlinkhq/metascraper/commit/a07cb687162637adb9e7d5e6f7a5ea76c9dd2d3d))

### Features

* update got ([f11838b](https://github.com/microlinkhq/metascraper/commit/f11838b20742a60a87124878ade2761b31828b7f))
* update got ([aa9481e](https://github.com/microlinkhq/metascraper/commit/aa9481e2487a9054b2f5586e014c18dd6fb42626))

## [5.10.7](https://github.com/microlinkhq/metascraper/compare/v5.10.6...v5.10.7) (2020-02-01)

**Note:** Version bump only for package metascraper

## [5.10.6](https://github.com/microlinkhq/metascraper/compare/v5.10.5...v5.10.6) (2020-01-22)

**Note:** Version bump only for package metascraper

## [5.10.5](https://github.com/microlinkhq/metascraper/compare/v5.10.4...v5.10.5) (2020-01-18)

**Note:** Version bump only for package metascraper

## [5.10.4](https://github.com/microlinkhq/metascraper/compare/v5.10.3...v5.10.4) (2020-01-17)

**Note:** Version bump only for package metascraper

## [5.10.3](https://github.com/microlinkhq/metascraper/compare/v5.10.2...v5.10.3) (2020-01-15)

**Note:** Version bump only for package metascraper

## [5.10.2](https://github.com/microlinkhq/metascraper/compare/v5.10.1...v5.10.2) (2020-01-14)

**Note:** Version bump only for package metascraper

## [5.10.1](https://github.com/microlinkhq/metascraper/compare/v5.10.0...v5.10.1) (2020-01-07)

**Note:** Version bump only for package metascraper

# [5.10.0](https://github.com/microlinkhq/metascraper/compare/v5.9.5...v5.10.0) (2020-01-07)

### Features

* support pass custom got opts ([8b04337](https://github.com/microlinkhq/metascraper/commit/8b04337d8009b988f4798dd760f0a241196d9ada))

## [5.9.5](https://github.com/microlinkhq/metascraper/compare/v5.9.4...v5.9.5) (2020-01-07)

**Note:** Version bump only for package metascraper

## [5.9.4](https://github.com/microlinkhq/metascraper/compare/v5.9.3...v5.9.4) (2020-01-03)

**Note:** Version bump only for package metascraper

## [5.9.3](https://github.com/microlinkhq/metascraper/compare/v5.9.2...v5.9.3) (2020-01-02)

**Note:** Version bump only for package metascraper

## [5.9.2](https://github.com/microlinkhq/metascraper/compare/v5.9.1...v5.9.2) (2020-01-01)

### Bug Fixes

* interface ([4c824a2](https://github.com/microlinkhq/metascraper/commit/4c824a278fc327f913832231e0149688f9f87337))

## [5.9.1](https://github.com/microlinkhq/metascraper/compare/v5.9.0...v5.9.1) (2020-01-01)

**Note:** Version bump only for package metascraper

# [5.9.0](https://github.com/microlinkhq/metascraper/compare/v5.8.15...v5.9.0) (2019-12-30)

### Features

* remove xss ([#252](https://github.com/microlinkhq/metascraper/issues/252)) ([87670c1](https://github.com/microlinkhq/metascraper/commit/87670c1e9fe0a91aef86af920b23cf6a98cdf5d5)), closes [#251](https://github.com/microlinkhq/metascraper/issues/251)

## [5.8.15](https://github.com/microlinkhq/metascraper/compare/v5.8.14...v5.8.15) (2019-12-28)

### Bug Fixes

* ensure to pass description options ([#250](https://github.com/microlinkhq/metascraper/issues/250)) ([9637022](https://github.com/microlinkhq/metascraper/commit/9637022a5fe9049c3454fe35aa672511639e0acb))

## [5.8.14](https://github.com/microlinkhq/metascraper/compare/v5.8.13...v5.8.14) (2019-12-23)

### Bug Fixes

* omit 404 twitter urls ([93674e0](https://github.com/microlinkhq/metascraper/commit/93674e0dc2de03d6a5e694928e10fad67d028bb5))

## [5.8.13](https://github.com/microlinkhq/metascraper/compare/v5.8.12...v5.8.13) (2019-12-21)

### Bug Fixes

* get protocol based on URL schema ([dce1863](https://github.com/microlinkhq/metascraper/commit/dce18637bbf65a40d8bfc316efe2b14c424d6d99))

## [5.8.12](https://github.com/microlinkhq/metascraper/compare/v5.8.11...v5.8.12) (2019-12-17)

### Bug Fixes

* parse years ([c65f73e](https://github.com/microlinkhq/metascraper/commit/c65f73ed4c3446ec9f72dd2d8a7b7e97d815fabd))

## [5.8.11](https://github.com/microlinkhq/metascraper/compare/v5.8.10...v5.8.11) (2019-12-15)

### Bug Fixes

* files field ([6c57864](https://github.com/microlinkhq/metascraper/commit/6c5786474f02192078e5a0ea68707ecb738ec54b))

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

### Bug Fixes

* ensure chrono output is a date ([2391f15](https://github.com/microlinkhq/metascraper/commit/2391f15a31de63943a4296baaec21b632da0a5c0))

## [5.8.4](https://github.com/microlinkhq/metascraper/compare/v5.8.3...v5.8.4) (2019-11-11)

**Note:** Version bump only for package metascraper

## [5.8.3](https://github.com/microlinkhq/metascraper/compare/v5.8.2...v5.8.3) (2019-11-09)

### Bug Fixes

* ensure only spotify urls are valid ([a707c57](https://github.com/microlinkhq/metascraper/commit/a707c574d1afd0f1765260bba69b7fbb29a90600))

## [5.8.2](https://github.com/microlinkhq/metascraper/compare/v5.8.1...v5.8.2) (2019-11-09)

**Note:** Version bump only for package metascraper

## [5.8.1](https://github.com/microlinkhq/metascraper/compare/v5.8.0...v5.8.1) (2019-11-09)

### Bug Fixes

* ensure innerRules is a collection ([#234](https://github.com/microlinkhq/metascraper/issues/234)) ([04fe20d](https://github.com/microlinkhq/metascraper/commit/04fe20dd9db5686d778ad614f69f545728368dbb))

# [5.8.0](https://github.com/microlinkhq/metascraper/compare/v5.7.21...v5.8.0) (2019-11-08)

### Features

* add spotify integration ([#232](https://github.com/microlinkhq/metascraper/issues/232)) ([74cd3ac](https://github.com/microlinkhq/metascraper/commit/74cd3ac112323baef229b5b49075343997bc628a))

## [5.7.21](https://github.com/microlinkhq/metascraper/compare/v5.7.20...v5.7.21) (2019-11-08)

**Note:** Version bump only for package metascraper

## [5.7.20](https://github.com/microlinkhq/metascraper/compare/v5.7.19...v5.7.20) (2019-11-07)

**Note:** Version bump only for package metascraper

## [5.7.19](https://github.com/microlinkhq/metascraper/compare/v5.7.18...v5.7.19) (2019-11-07)

### Bug Fixes

* compose absolute url properly ([17b55ca](https://github.com/microlinkhq/metascraper/commit/17b55cabf06f95f1aef9bce305cafba623b811e8))
* remove only ([a81002c](https://github.com/microlinkhq/metascraper/commit/a81002cd76748bf6603c75318e2616b856557d56))

## [5.7.18](https://github.com/microlinkhq/metascraper/compare/v5.7.17...v5.7.18) (2019-11-07)

**Note:** Version bump only for package metascraper

## [5.7.17](https://github.com/microlinkhq/metascraper/compare/v5.7.16...v5.7.17) (2019-10-29)

**Note:** Version bump only for package metascraper

## [5.7.16](https://github.com/microlinkhq/metascraper/compare/v5.7.15...v5.7.16) (2019-10-26)

**Note:** Version bump only for package metascraper

## [5.7.15](https://github.com/microlinkhq/metascraper/compare/v5.7.14...v5.7.15) (2019-10-24)

### Bug Fixes

* retry ([b768aa1](https://github.com/microlinkhq/metascraper/commit/b768aa15a589ba2da54267c3e4f0f60a455d90f6))

## [5.7.14](https://github.com/microlinkhq/metascraper/compare/v5.7.13...v5.7.14) (2019-10-24)

**Note:** Version bump only for package metascraper

## [5.7.13](https://github.com/microlinkhq/metascraper/compare/v5.7.12...v5.7.13) (2019-10-23)

**Note:** Version bump only for package metascraper

## [5.7.12](https://github.com/microlinkhq/metascraper/compare/v5.7.11...v5.7.12) (2019-10-20)

### Bug Fixes

* use undefined ([ae693e3](https://github.com/microlinkhq/metascraper/commit/ae693e3))

## [5.7.11](https://github.com/microlinkhq/metascraper/compare/v5.7.10...v5.7.11) (2019-10-20)

**Note:** Version bump only for package metascraper

## [5.7.10](https://github.com/microlinkhq/metascraper/compare/v5.7.9...v5.7.10) (2019-10-20)

**Note:** Version bump only for package metascraper

## [5.7.9](https://github.com/microlinkhq/metascraper/compare/v5.7.8...v5.7.9) (2019-10-18)

### Bug Fixes

* missing await ([7fbd220](https://github.com/microlinkhq/metascraper/commit/7fbd220))

## [5.7.8](https://github.com/microlinkhq/metascraper/compare/v5.7.7...v5.7.8) (2019-10-18)

**Note:** Version bump only for package metascraper

## [5.7.7](https://github.com/microlinkhq/metascraper/compare/v5.7.6...v5.7.7) (2019-10-17)

### Bug Fixes

* condition under no tunnel ([a1866f1](https://github.com/microlinkhq/metascraper/commit/a1866f1))
* don't loop if max tunnel size is reached ([3a014f4](https://github.com/microlinkhq/metascraper/commit/3a014f4))

## [5.7.6](https://github.com/microlinkhq/metascraper/compare/v5.7.5...v5.7.6) (2019-09-29)

**Note:** Version bump only for package metascraper

## [5.7.5](https://github.com/microlinkhq/metascraper/compare/v5.7.4...v5.7.5) (2019-09-23)

**Note:** Version bump only for package metascraper

## [5.7.4](https://github.com/microlinkhq/metascraper/compare/v5.7.3...v5.7.4) (2019-09-13)

**Note:** Version bump only for package metascraper

## [5.7.3](https://github.com/microlinkhq/metascraper/compare/v5.7.2...v5.7.3) (2019-09-13)

**Note:** Version bump only for package metascraper

## [5.7.2](https://github.com/microlinkhq/metascraper/compare/v5.7.1...v5.7.2) (2019-09-12)

**Note:** Version bump only for package metascraper

## [5.7.1](https://github.com/microlinkhq/metascraper/compare/v5.7.0...v5.7.1) (2019-09-12)

**Note:** Version bump only for package metascraper

# [5.7.0](https://github.com/microlinkhq/metascraper/compare/v5.6.8...v5.7.0) (2019-09-12)

### Features

* fixes [#207](https://github.com/microlinkhq/metascraper/issues/207): parse multiple json-ld blocks ([#208](https://github.com/microlinkhq/metascraper/issues/208)) ([0c8ee94](https://github.com/microlinkhq/metascraper/commit/0c8ee94))

## [5.6.8](https://github.com/microlinkhq/metascraper/compare/v5.6.7...v5.6.8) (2019-08-30)

**Note:** Version bump only for package metascraper

## [5.6.7](https://github.com/microlinkhq/metascraper/compare/v5.6.6...v5.6.7) (2019-08-30)

**Note:** Version bump only for package metascraper

## [5.6.6](https://github.com/microlinkhq/metascraper/compare/v5.6.5...v5.6.6) (2019-08-22)

### Bug Fixes

* linter ([ef3c6ed](https://github.com/microlinkhq/metascraper/commit/ef3c6ed))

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

## [5.5.1](https://github.com/microlinkhq/metascraper/compare/v5.5.0...v5.5.1) (2019-06-20)

**Note:** Version bump only for package metascraper

# [5.5.0](https://github.com/microlinkhq/metascraper/compare/v5.4.7...v5.5.0) (2019-06-20)

### Features

* add metascraper-uol ([#183](https://github.com/microlinkhq/metascraper/issues/183)) ([2a06b1d](https://github.com/microlinkhq/metascraper/commit/2a06b1d))

## [5.4.7](https://github.com/microlinkhq/metascraper/compare/v5.4.6...v5.4.7) (2019-06-20)

**Note:** Version bump only for package metascraper

## [5.4.6](https://github.com/microlinkhq/metascraper/compare/v5.4.5...v5.4.6) (2019-06-19)

**Note:** Version bump only for package metascraper

## [5.4.5](https://github.com/microlinkhq/metascraper/compare/v5.4.4...v5.4.5) (2019-06-19)

**Note:** Version bump only for package metascraper

## [5.4.4](https://github.com/microlinkhq/metascraper/compare/v5.4.3...v5.4.4) (2019-06-14)

**Note:** Version bump only for package metascraper

## [5.4.3](https://github.com/microlinkhq/metascraper/compare/v5.4.2...v5.4.3) (2019-06-12)

### Bug Fixes

* only use entry-title selector when only one entry-title exists ([#178](https://github.com/microlinkhq/metascraper/issues/178)) ([83aec6f](https://github.com/microlinkhq/metascraper/commit/83aec6f))

## [5.4.2](https://github.com/microlinkhq/metascraper/compare/v5.4.1...v5.4.2) (2019-06-05)

**Note:** Version bump only for package metascraper

## [5.4.1](https://github.com/microlinkhq/metascraper/compare/v5.4.0...v5.4.1) (2019-06-05)

### Bug Fixes

* ensure value exist ([3132a92](https://github.com/microlinkhq/metascraper/commit/3132a92))

## [5.3.4](https://github.com/microlinkhq/metascraper/compare/v5.3.3...v5.3.4) (2019-05-30)

**Note:** Version bump only for package metascraper

## [5.3.3](https://github.com/microlinkhq/metascraper/compare/v5.3.2...v5.3.3) (2019-05-28)

### Bug Fixes

* ensure to access just if exist ([#174](https://github.com/microlinkhq/metascraper/issues/174)) ([9350086](https://github.com/microlinkhq/metascraper/commit/9350086))

## [5.3.2](https://github.com/microlinkhq/metascraper/compare/v5.3.1...v5.3.2) (2019-05-20)

**Note:** Version bump only for package metascraper

## [5.3.1](https://github.com/microlinkhq/metascraper/compare/v5.3.0...v5.3.1) (2019-05-17)

### Bug Fixes

* count ([bb12aaf](https://github.com/microlinkhq/metascraper/commit/bb12aaf))

## [5.2.4](https://github.com/microlinkhq/metascraper/compare/v5.2.3...v5.2.4) (2019-05-07)

### Bug Fixes

* gif as image format ([#171](https://github.com/microlinkhq/metascraper/issues/171)) ([1fbdae2](https://github.com/microlinkhq/metascraper/commit/1fbdae2))

## [5.2.3](https://github.com/microlinkhq/metascraper/compare/v5.2.2...v5.2.3) (2019-05-05)

**Note:** Version bump only for package metascraper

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

### Bug Fixes

* ensure external requests has early timeout ([#162](https://github.com/microlinkhq/metascraper/issues/162)) ([f7a7816](https://github.com/microlinkhq/metascraper/commit/f7a7816))

## [5.0.1](https://github.com/microlinkhq/metascraper/compare/v5.0.0...v5.0.1) (2019-03-17)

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

# [4.10.0](https://github.com/microlinkhq/metascraper/compare/v4.9.0...v4.10.0) (2019-01-13)

### Features

* remove unnecessary dependency ([8dbb1ac](https://github.com/microlinkhq/metascraper/commit/8dbb1ac))

## [4.8.5](https://github.com/microlinkhq/metascraper/compare/v4.8.4...v4.8.5) (2018-12-25)

**Note:** Version bump only for package metascraper

## [4.8.4](https://github.com/microlinkhq/metascraper/compare/v4.8.3...v4.8.4) (2018-12-16)

### Bug Fixes

* avoid use generic publisher ([#141](https://github.com/microlinkhq/metascraper/issues/141)) ([c13f833](https://github.com/microlinkhq/metascraper/commit/c13f833))

## [4.8.3](https://github.com/microlinkhq/metascraper/compare/v4.8.2...v4.8.3) (2018-12-15)

**Note:** Version bump only for package metascraper

## [4.8.2](https://github.com/microlinkhq/metascraper/compare/v4.8.1...v4.8.2) (2018-12-12)

### Bug Fixes

* ensure buffer has enough space ([#136](https://github.com/microlinkhq/metascraper/issues/136)) ([8bd7be3](https://github.com/microlinkhq/metascraper/commit/8bd7be3)), closes [#issuecomment-253184229](https://github.com/microlinkhq/metascraper/issues/issuecomment-253184229)

## [4.8.1](https://github.com/microlinkhq/metascraper/compare/v4.8.0...v4.8.1) (2018-12-07)

### Bug Fixes

* use agent for Twitter request ([#135](https://github.com/microlinkhq/metascraper/issues/135)) ([ed3e1a2](https://github.com/microlinkhq/metascraper/commit/ed3e1a2))

# [4.8.0](https://github.com/microlinkhq/metascraper/compare/v4.7.0...v4.8.0) (2018-11-19)

### Features

* fulfilled twitter promise ([#133](https://github.com/microlinkhq/metascraper/issues/133)) ([5e89fe5](https://github.com/microlinkhq/metascraper/commit/5e89fe5))

##  (2018-11-16)

## 4.7.0 (2018-11-16)

* Update dependencies (#132) ([a256f0c](https://github.com/microlinkhq/metascraper/commit/a256f0c)), closes [#132](https://github.com/microlinkhq/metascraper/issues/132)
* v4.7.0 ([a7d53da](https://github.com/microlinkhq/metascraper/commit/a7d53da))
* fix: reset token every 10min ([cf8cd92](https://github.com/microlinkhq/metascraper/commit/cf8cd92))

## <small>4.6.1 (2018-10-28)</small>

* v4.6.1 ([dc664c3](https://github.com/microlinkhq/metascraper/commit/dc664c3))
* fix: use `onError` for capture error (#130) ([dcf9e23](https://github.com/microlinkhq/metascraper/commit/dcf9e23)), closes [#130](https://github.com/microlinkhq/metascraper/issues/130)

## 4.6.0 (2018-10-24)

* v4.6.0 ([0ef7ad5](https://github.com/microlinkhq/metascraper/commit/0ef7ad5))
* feat: get language from twitter payload (#129) ([80d5ddf](https://github.com/microlinkhq/metascraper/commit/80d5ddf)), closes [#129](https://github.com/microlinkhq/metascraper/issues/129)

## <small>4.5.6 (2018-10-23)</small>

* v4.5.6 ([e90bb13](https://github.com/microlinkhq/metascraper/commit/e90bb13))
* fix: add proxy support at youtube-dl ([c2c0fea](https://github.com/microlinkhq/metascraper/commit/c2c0fea))
* fix: iterate over new formats detected ([14db749](https://github.com/microlinkhq/metascraper/commit/14db749))

## <small>4.5.5 (2018-10-21)</small>

* v4.5.5 ([679424c](https://github.com/microlinkhq/metascraper/commit/679424c))
* build: setup conventional workflow ([b3e0a9e](https://github.com/microlinkhq/metascraper/commit/b3e0a9e))

## <small>4.5.5-alpha.0 (2018-10-21)</small>

* Update Changelog ([5107f87](https://github.com/microlinkhq/metascraper/commit/5107f87))
* v4.5.5-alpha.0 ([a9acb05](https://github.com/microlinkhq/metascraper/commit/a9acb05))
* build: add automate-release workflow ([a6b0493](https://github.com/microlinkhq/metascraper/commit/a6b0493))
* build: update dependencies ([8597ea7](https://github.com/microlinkhq/metascraper/commit/8597ea7))

## <small>4.5.4 (2018-10-17)</small>

* Prefer mp4 video if it is available (#127) ([2d92376](https://github.com/microlinkhq/metascraper/commit/2d92376)), closes [#127](https://github.com/microlinkhq/metascraper/issues/127)
* Update Changelog ([b8d5445](https://github.com/microlinkhq/metascraper/commit/b8d5445))
* v4.5.4 ([5fc2f5c](https://github.com/microlinkhq/metascraper/commit/5fc2f5c))

## <small>4.5.3 (2018-10-11)</small>

* Get original tweet id ([ac7e5e9](https://github.com/microlinkhq/metascraper/commit/ac7e5e9))
* Update Changelog ([f8167ed](https://github.com/microlinkhq/metascraper/commit/f8167ed))
* v4.5.3 ([e01b4b2](https://github.com/microlinkhq/metascraper/commit/e01b4b2))

## <small>4.5.2 (2018-10-05)</small>

* Add tunnel support (#124) ([084e9e6](https://github.com/microlinkhq/metascraper/commit/084e9e6)), closes [#124](https://github.com/microlinkhq/metascraper/issues/124)
* Update Changelog ([1319563](https://github.com/microlinkhq/metascraper/commit/1319563))
* v4.5.2 ([29bcc2c](https://github.com/microlinkhq/metascraper/commit/29bcc2c))

## <small>4.5.1 (2018-10-04)</small>

* Revert "Avoid use Twitter API (#122)" ([66ca721](https://github.com/microlinkhq/metascraper/commit/66ca721)), closes [#122](https://github.com/microlinkhq/metascraper/issues/122)
* Update Changelog ([6481681](https://github.com/microlinkhq/metascraper/commit/6481681))
* v4.5.1 ([af004a4](https://github.com/microlinkhq/metascraper/commit/af004a4))

## 4.5.0 (2018-09-30)

* Refactor tests ([b9d4c5f](https://github.com/microlinkhq/metascraper/commit/b9d4c5f))
* Update Changelog ([024d5f3](https://github.com/microlinkhq/metascraper/commit/024d5f3))
* Use prerender for extracting HTML ([4b6c034](https://github.com/microlinkhq/metascraper/commit/4b6c034))
* v4.5.0 ([3c6970b](https://github.com/microlinkhq/metascraper/commit/3c6970b))

## <small>4.4.4 (2018-09-29)</small>

* Avoid use Twitter API (#122) ([71c7071](https://github.com/microlinkhq/metascraper/commit/71c7071)), closes [#122](https://github.com/microlinkhq/metascraper/issues/122) [/github.com/loklak/loklak_server/blob/7c513ae7949718399a7cf06bb19e80da362ef396/src/org/loklak/harvester/TwitterScraper.java#L486-L506](https://github.com//github.com/loklak/loklak_server/blob/7c513ae7949718399a7cf06bb19e80da362ef396/src/org/loklak/harvester/TwitterScraper.java/issues/L486-L506)
* Update Changelog ([3b581b6](https://github.com/microlinkhq/metascraper/commit/3b581b6))
* v4.4.4 ([fd0c0a9](https://github.com/microlinkhq/metascraper/commit/fd0c0a9))

## <small>4.4.3 (2018-09-26)</small>

* Disable retry ([5dc9c54](https://github.com/microlinkhq/metascraper/commit/5dc9c54))
* Update Changelog ([65de378](https://github.com/microlinkhq/metascraper/commit/65de378))
* Update rate limit window ([82b1218](https://github.com/microlinkhq/metascraper/commit/82b1218))
* v4.4.3 ([8ecb4f5](https://github.com/microlinkhq/metascraper/commit/8ecb4f5))

## <small>4.4.2 (2018-09-21)</small>

* Update Changelog ([82e44fa](https://github.com/microlinkhq/metascraper/commit/82e44fa))
* Update limit rates ([d7d0052](https://github.com/microlinkhq/metascraper/commit/d7d0052))
* v4.4.2 ([f6df434](https://github.com/microlinkhq/metascraper/commit/f6df434))

## <small>4.4.1 (2018-09-20)</small>

* Refresh token after expiration ([c99b57b](https://github.com/microlinkhq/metascraper/commit/c99b57b))
* v4.4.1 ([817663a](https://github.com/microlinkhq/metascraper/commit/817663a))

## 4.4.0 (2018-09-19)

* Move memoize token into an external dependency (#120) ([96b3bcc](https://github.com/microlinkhq/metascraper/commit/96b3bcc)), closes [#120](https://github.com/microlinkhq/metascraper/issues/120)
* Update Changelog ([32fc3dd](https://github.com/microlinkhq/metascraper/commit/32fc3dd))
* Update scripts ([c64a111](https://github.com/microlinkhq/metascraper/commit/c64a111))
* v4.4.0 ([933b562](https://github.com/microlinkhq/metascraper/commit/933b562))

## <small>4.3.6 (2018-09-19)</small>

* Add memoize for successive API calls (#119) ([d615b36](https://github.com/microlinkhq/metascraper/commit/d615b36)), closes [#119](https://github.com/microlinkhq/metascraper/issues/119)
* Update Changelog ([d4cf08b](https://github.com/microlinkhq/metascraper/commit/d4cf08b))
* Update contributors ([ad4468c](https://github.com/microlinkhq/metascraper/commit/ad4468c))
* Update scripts ([760657b](https://github.com/microlinkhq/metascraper/commit/760657b))
* v4.3.6 ([4bc9178](https://github.com/microlinkhq/metascraper/commit/4bc9178))

## <small>4.3.5 (2018-09-18)</small>

* Throw qualified errors (#118) ([efe7710](https://github.com/microlinkhq/metascraper/commit/efe7710)), closes [#118](https://github.com/microlinkhq/metascraper/issues/118)
* Update Changelog ([6639bdb](https://github.com/microlinkhq/metascraper/commit/6639bdb))
* Update dependencies ([795aeb5](https://github.com/microlinkhq/metascraper/commit/795aeb5))
* v4.3.5 ([049ef06](https://github.com/microlinkhq/metascraper/commit/049ef06))

## <small>4.3.4 (2018-09-15)</small>

* Fix lint ([395c98c](https://github.com/microlinkhq/metascraper/commit/395c98c))
* Only get video from tweets urls from Twitter ([1313fd7](https://github.com/microlinkhq/metascraper/commit/1313fd7))
* Update Changelog ([0f84e19](https://github.com/microlinkhq/metascraper/commit/0f84e19))
* v4.3.4 ([82a5abf](https://github.com/microlinkhq/metascraper/commit/82a5abf))

## <small>4.3.3 (2018-09-09)</small>

* Handle unsupported urls gracefully ([93d37a3](https://github.com/microlinkhq/metascraper/commit/93d37a3))
* Update Changelog ([86b443f](https://github.com/microlinkhq/metascraper/commit/86b443f))
* Update scripts ([3fa3fed](https://github.com/microlinkhq/metascraper/commit/3fa3fed))
* v4.3.3 ([b7d0526](https://github.com/microlinkhq/metascraper/commit/b7d0526))

## <small>4.3.2 (2018-09-07)</small>

* Fix publisher (#117) ([501940e](https://github.com/microlinkhq/metascraper/commit/501940e)), closes [#117](https://github.com/microlinkhq/metascraper/issues/117)
* More authors to root project ([57638a7](https://github.com/microlinkhq/metascraper/commit/57638a7)), closes [#116](https://github.com/microlinkhq/metascraper/issues/116)
* Update Changelog ([59f0216](https://github.com/microlinkhq/metascraper/commit/59f0216))
* v4.3.2 ([0ece288](https://github.com/microlinkhq/metascraper/commit/0ece288))

## <small>4.3.1 (2018-09-05)</small>

* Exit early if no twitter videos detected (#115) ([a69979f](https://github.com/microlinkhq/metascraper/commit/a69979f)), closes [#115](https://github.com/microlinkhq/metascraper/issues/115)
* Update Changelog ([25cec6f](https://github.com/microlinkhq/metascraper/commit/25cec6f))
* v4.3.1 ([24c388e](https://github.com/microlinkhq/metascraper/commit/24c388e))

## 4.3.0 (2018-09-04)

* Add metascraper lang detector package (#114) ([f379837](https://github.com/microlinkhq/metascraper/commit/f379837)), closes [#114](https://github.com/microlinkhq/metascraper/issues/114)
* Add metascraper-audio (#113) ([face7e1](https://github.com/microlinkhq/metascraper/commit/face7e1)), closes [#113](https://github.com/microlinkhq/metascraper/issues/113)
* Fix generate rule interface correctly ([b41007e](https://github.com/microlinkhq/metascraper/commit/b41007e))
* Update Changelog ([531093b](https://github.com/microlinkhq/metascraper/commit/531093b))
* Update rules bundles ([5131af0](https://github.com/microlinkhq/metascraper/commit/5131af0))
* v4.3.0 ([1ab950c](https://github.com/microlinkhq/metascraper/commit/1ab950c))

## 4.2.0 (2018-09-01)

* Add image url helper ([b7e2987](https://github.com/microlinkhq/metascraper/commit/b7e2987))
* Update Changelog ([c0b9ef5](https://github.com/microlinkhq/metascraper/commit/c0b9ef5))
* v4.2.0 ([e035974](https://github.com/microlinkhq/metascraper/commit/e035974))

## 4.1.0 (2018-09-01)

* Add `greyscale` option to Clearbit logo API (#110) ([137b2f4](https://github.com/microlinkhq/metascraper/commit/137b2f4)), closes [#110](https://github.com/microlinkhq/metascraper/issues/110)
* Add audio support ([7d5ad34](https://github.com/microlinkhq/metascraper/commit/7d5ad34))
* Add audio support ([9f09429](https://github.com/microlinkhq/metascraper/commit/9f09429))
* Fix tests ([00584d3](https://github.com/microlinkhq/metascraper/commit/00584d3))
* Fix tests ([6fd95b4](https://github.com/microlinkhq/metascraper/commit/6fd95b4))
* Lock standard version ([82c6108](https://github.com/microlinkhq/metascraper/commit/82c6108))
* Lock standard version ([b61e68d](https://github.com/microlinkhq/metascraper/commit/b61e68d))
* Move helpers method into helpers package ([b845f45](https://github.com/microlinkhq/metascraper/commit/b845f45))
* Move helpers method into helpers package ([a807b70](https://github.com/microlinkhq/metascraper/commit/a807b70))
* Remove unnecesary test ([fe3efa6](https://github.com/microlinkhq/metascraper/commit/fe3efa6))
* Remove unnecesary test ([153f5d1](https://github.com/microlinkhq/metascraper/commit/153f5d1))
* Rename video-provider → media-provider ([2838e12](https://github.com/microlinkhq/metascraper/commit/2838e12))
* Rename video-provider → media-provider ([77080db](https://github.com/microlinkhq/metascraper/commit/77080db))
* Return a collection of urls ([7f54518](https://github.com/microlinkhq/metascraper/commit/7f54518))
* Return a collection of urls ([9ffcd67](https://github.com/microlinkhq/metascraper/commit/9ffcd67))
* Strict url validation ([edfb8a0](https://github.com/microlinkhq/metascraper/commit/edfb8a0))
* Strict url validation ([b63564f](https://github.com/microlinkhq/metascraper/commit/b63564f))
* Tweaks ([10faffd](https://github.com/microlinkhq/metascraper/commit/10faffd))
* Tweaks ([99a52ef](https://github.com/microlinkhq/metascraper/commit/99a52ef))
* Update Changelog ([4ddd209](https://github.com/microlinkhq/metascraper/commit/4ddd209))
* Update dependencies (#112) ([4ecf92d](https://github.com/microlinkhq/metascraper/commit/4ecf92d)), closes [#112](https://github.com/microlinkhq/metascraper/issues/112)
* v4.1.0 ([6b08dfa](https://github.com/microlinkhq/metascraper/commit/6b08dfa))
* Video is a collection ([97fcfae](https://github.com/microlinkhq/metascraper/commit/97fcfae))
* Video is a collection ([19405c2](https://github.com/microlinkhq/metascraper/commit/19405c2))
* video is string ([1e3227b](https://github.com/microlinkhq/metascraper/commit/1e3227b))
* video is string ([41e5806](https://github.com/microlinkhq/metascraper/commit/41e5806))

## <small>4.0.3 (2018-08-28)</small>

* Add condition to stop ([e49a85c](https://github.com/microlinkhq/metascraper/commit/e49a85c))
* Update Changelog ([8766f13](https://github.com/microlinkhq/metascraper/commit/8766f13))
* v4.0.3 ([a2027c9](https://github.com/microlinkhq/metascraper/commit/a2027c9))

## <small>4.0.2 (2018-08-27)</small>

* Update Changelog ([321a2ab](https://github.com/microlinkhq/metascraper/commit/321a2ab))
* Update peer dependency to metascraper 4 ([a837299](https://github.com/microlinkhq/metascraper/commit/a837299))
* v4.0.2 ([a287d23](https://github.com/microlinkhq/metascraper/commit/a287d23))

## <small>4.0.1 (2018-08-26)</small>

* Add tests ([58c26f0](https://github.com/microlinkhq/metascraper/commit/58c26f0))
* Improve publisher detection based on title (#109) ([840ac8b](https://github.com/microlinkhq/metascraper/commit/840ac8b)), closes [#109](https://github.com/microlinkhq/metascraper/issues/109)
* Update Changelog ([2a3dc73](https://github.com/microlinkhq/metascraper/commit/2a3dc73))
* Update ISSUE_TEMPLATE.md ([f35ca69](https://github.com/microlinkhq/metascraper/commit/f35ca69))
* v4.0.1 ([94c0281](https://github.com/microlinkhq/metascraper/commit/94c0281))

## 4.0.0 (2018-08-24)

* Remove autoload ([9d3745b](https://github.com/microlinkhq/metascraper/commit/9d3745b))
* Remove autoload (#106) ([60b0adb](https://github.com/microlinkhq/metascraper/commit/60b0adb)), closes [#106](https://github.com/microlinkhq/metascraper/issues/106)
* Remove lazy intializer ([d63fcc8](https://github.com/microlinkhq/metascraper/commit/d63fcc8))
* Update Changelog ([76d5329](https://github.com/microlinkhq/metascraper/commit/76d5329))
* Update dependencies ([19aca42](https://github.com/microlinkhq/metascraper/commit/19aca42))
* Update Docs ([7fd6b15](https://github.com/microlinkhq/metascraper/commit/7fd6b15))
* v4.0.0 ([7901fb6](https://github.com/microlinkhq/metascraper/commit/7901fb6))

## <small>3.13.2 (2018-08-18)</small>

* Oh twitter ([23f641d](https://github.com/microlinkhq/metascraper/commit/23f641d))
* Update Changelog ([9c5463b](https://github.com/microlinkhq/metascraper/commit/9c5463b))
* v3.13.2 ([f4a0b21](https://github.com/microlinkhq/metascraper/commit/f4a0b21))

## <small>3.13.1 (2018-08-18)</small>

* At least video need to be mp4 format ([f6fd92a](https://github.com/microlinkhq/metascraper/commit/f6fd92a))
* Update Changelog ([b012514](https://github.com/microlinkhq/metascraper/commit/b012514))
* v3.13.1 ([8928e95](https://github.com/microlinkhq/metascraper/commit/8928e95))

## 3.13.0 (2018-08-17)

* Better twitter video extraction (#104) ([eb8778c](https://github.com/microlinkhq/metascraper/commit/eb8778c)), closes [#104](https://github.com/microlinkhq/metascraper/issues/104)
* Unify lint-staged ([4e2ae4d](https://github.com/microlinkhq/metascraper/commit/4e2ae4d))
* Update Changelog ([840ff6f](https://github.com/microlinkhq/metascraper/commit/840ff6f))
* v3.13.0 ([3327bab](https://github.com/microlinkhq/metascraper/commit/3327bab))

## <small>3.12.1 (2018-08-17)</small>

* Update Changelog ([718b0c8](https://github.com/microlinkhq/metascraper/commit/718b0c8))
* Update dependencies ([51c7c52](https://github.com/microlinkhq/metascraper/commit/51c7c52))
* Use title instead of to-title-case (#103) ([5d25245](https://github.com/microlinkhq/metascraper/commit/5d25245)), closes [#103](https://github.com/microlinkhq/metascraper/issues/103)
* v3.12.1 ([9baa717](https://github.com/microlinkhq/metascraper/commit/9baa717))

## 3.12.0 (2018-08-15)

* Use twdown for twitter videos ([0a74da4](https://github.com/microlinkhq/metascraper/commit/0a74da4))
* v3.12.0 ([355b404](https://github.com/microlinkhq/metascraper/commit/355b404))

## <small>3.11.12 (2018-08-13)</small>

* Fix typo ([35b0ca6](https://github.com/microlinkhq/metascraper/commit/35b0ca6))
* Remove residual data ([b66a28c](https://github.com/microlinkhq/metascraper/commit/b66a28c))
* v3.11.12 ([815ba2b](https://github.com/microlinkhq/metascraper/commit/815ba2b))

## <small>3.11.11 (2018-08-13)</small>

* Improve video detection ([3a326ab](https://github.com/microlinkhq/metascraper/commit/3a326ab))
* v3.11.11 ([0d5ee77](https://github.com/microlinkhq/metascraper/commit/0d5ee77))

## <small>3.11.10 (2018-08-11)</small>

* v3.11.10 ([63b10e1](https://github.com/microlinkhq/metascraper/commit/63b10e1))

## <small>3.11.9 (2018-08-11)</small>

* Add file extension ([3236005](https://github.com/microlinkhq/metascraper/commit/3236005))
* Add providers script ([68ece2b](https://github.com/microlinkhq/metascraper/commit/68ece2b))
* Cache non supported urls as well ([837c76c](https://github.com/microlinkhq/metascraper/commit/837c76c))
* Detect extractors without HTTP request ([1a64a14](https://github.com/microlinkhq/metascraper/commit/1a64a14))
* Ensure `normalizeHttp` is false by default (#101) ([339d473](https://github.com/microlinkhq/metascraper/commit/339d473)), closes [#101](https://github.com/microlinkhq/metascraper/issues/101)
* Fix linter ([569a6bd](https://github.com/microlinkhq/metascraper/commit/569a6bd))
* Remove postinstall script ([f8734db](https://github.com/microlinkhq/metascraper/commit/f8734db)), closes [/github.com/rg3/youtube-dl/issues/17208#issuecomment-412262556](https://github.com//github.com/rg3/youtube-dl/issues/17208/issues/issuecomment-412262556)
* Tweaks ([c3bd078](https://github.com/microlinkhq/metascraper/commit/c3bd078))
* Update Changelog ([3c06b83](https://github.com/microlinkhq/metascraper/commit/3c06b83))
* Update dependencies ([234bd91](https://github.com/microlinkhq/metascraper/commit/234bd91))
* Update index.html ([5587ade](https://github.com/microlinkhq/metascraper/commit/5587ade))
* Update index.html ([3f16409](https://github.com/microlinkhq/metascraper/commit/3f16409))
* v3.11.9 ([c8e22e2](https://github.com/microlinkhq/metascraper/commit/c8e22e2))

## <small>3.11.8 (2018-07-10)</small>

* Update Changelog ([1b7685f](https://github.com/microlinkhq/metascraper/commit/1b7685f))
* Update dependencies (#100) ([630baec](https://github.com/microlinkhq/metascraper/commit/630baec)), closes [#100](https://github.com/microlinkhq/metascraper/issues/100)
* v3.11.8 ([841f367](https://github.com/microlinkhq/metascraper/commit/841f367))

## <small>3.11.7 (2018-07-06)</small>

* Update Changelog ([5c2e904](https://github.com/microlinkhq/metascraper/commit/5c2e904))
* Update dependencies (#98) ([44e2f03](https://github.com/microlinkhq/metascraper/commit/44e2f03)), closes [#98](https://github.com/microlinkhq/metascraper/issues/98)
* v3.11.7 ([4197edc](https://github.com/microlinkhq/metascraper/commit/4197edc))

## <small>3.11.6 (2018-06-02)</small>

* Add abbility to use dom pseudo selectors ([8677a0d](https://github.com/microlinkhq/metascraper/commit/8677a0d))
* Update Changelog ([5f3d1da](https://github.com/microlinkhq/metascraper/commit/5f3d1da))
* Update dependencies ([4a74f0b](https://github.com/microlinkhq/metascraper/commit/4a74f0b))
* v3.11.6 ([43ce89f](https://github.com/microlinkhq/metascraper/commit/43ce89f))

## <small>3.11.5 (2018-05-29)</small>

* Don't remove trailing slash (#91) ([79f3330](https://github.com/microlinkhq/metascraper/commit/79f3330)), closes [#91](https://github.com/microlinkhq/metascraper/issues/91)
* Update Changelog ([d016735](https://github.com/microlinkhq/metascraper/commit/d016735))
* v3.11.5 ([bf8fd25](https://github.com/microlinkhq/metascraper/commit/bf8fd25))

## <small>3.11.4 (2018-05-27)</small>

* Expose validators for core rules (#89) ([feb2a4b](https://github.com/microlinkhq/metascraper/commit/feb2a4b)), closes [#89](https://github.com/microlinkhq/metascraper/issues/89)
* Update Changelog ([aba7526](https://github.com/microlinkhq/metascraper/commit/aba7526))
* Update dependency (#90) ([a7b1457](https://github.com/microlinkhq/metascraper/commit/a7b1457)), closes [#90](https://github.com/microlinkhq/metascraper/issues/90)
* v3.11.4 ([ca4b7d8](https://github.com/microlinkhq/metascraper/commit/ca4b7d8))

## <small>3.11.3 (2018-05-17)</small>

* Revert youtube-dl-installer ([33989b9](https://github.com/microlinkhq/metascraper/commit/33989b9))
* Update Changelog ([7e3e1fb](https://github.com/microlinkhq/metascraper/commit/7e3e1fb))
* v3.11.3 ([49af94c](https://github.com/microlinkhq/metascraper/commit/49af94c))

## <small>3.11.2 (2018-05-17)</small>

* Update Changelog ([1e7bf0f](https://github.com/microlinkhq/metascraper/commit/1e7bf0f))
* Update deps ([56ec5e6](https://github.com/microlinkhq/metascraper/commit/56ec5e6))
* v3.11.2 ([ffe6811](https://github.com/microlinkhq/metascraper/commit/ffe6811))

## <small>3.11.1 (2018-05-17)</small>

* Update Changelog ([d8a629f](https://github.com/microlinkhq/metascraper/commit/d8a629f))
* Use youtube-dl binary directly (#88) ([2409771](https://github.com/microlinkhq/metascraper/commit/2409771)), closes [#88](https://github.com/microlinkhq/metascraper/issues/88)
* v3.11.1 ([6b80d23](https://github.com/microlinkhq/metascraper/commit/6b80d23))

## 3.11.0 (2018-05-15)

* Avoid mutate state ([9a56e7d](https://github.com/microlinkhq/metascraper/commit/9a56e7d))
* Ensure to auto load rules just once ([cb18d36](https://github.com/microlinkhq/metascraper/commit/cb18d36))
* Pass rules as argument (#87) ([7c5e236](https://github.com/microlinkhq/metascraper/commit/7c5e236)), closes [#87](https://github.com/microlinkhq/metascraper/issues/87)
* Pass rules support ([766bff3](https://github.com/microlinkhq/metascraper/commit/766bff3))
* Update Changelog ([0bcc5ce](https://github.com/microlinkhq/metascraper/commit/0bcc5ce))
* v3.11.0 ([1558856](https://github.com/microlinkhq/metascraper/commit/1558856))

## <small>3.10.9 (2018-05-12)</small>

* Add itemprop image ([8e81660](https://github.com/microlinkhq/metascraper/commit/8e81660))
* Remove sailthru rules ([a36e240](https://github.com/microlinkhq/metascraper/commit/a36e240))
* Remove unnecessary author rules ([296fda7](https://github.com/microlinkhq/metascraper/commit/296fda7))
* Simplify publisher rules ([47ec0e5](https://github.com/microlinkhq/metascraper/commit/47ec0e5))
* Update Changelog ([9d49f87](https://github.com/microlinkhq/metascraper/commit/9d49f87))
* v3.10.9 ([810a1e5](https://github.com/microlinkhq/metascraper/commit/810a1e5))

## <small>3.10.8 (2018-05-10)</small>

* Update Changelog ([2dc8f84](https://github.com/microlinkhq/metascraper/commit/2dc8f84))
* Update dependencies (#85) ([672facc](https://github.com/microlinkhq/metascraper/commit/672facc)), closes [#85](https://github.com/microlinkhq/metascraper/issues/85)
* Use microlinkhq/normalize-url (#83) ([817fce6](https://github.com/microlinkhq/metascraper/commit/817fce6)), closes [#83](https://github.com/microlinkhq/metascraper/issues/83)
* v3.10.8 ([8ce6ecc](https://github.com/microlinkhq/metascraper/commit/8ce6ecc))

## <small>3.10.7 (2018-04-29)</small>

* Be possible pass opts ([d675cc9](https://github.com/microlinkhq/metascraper/commit/d675cc9))
* Update Changelog ([3a1e5da](https://github.com/microlinkhq/metascraper/commit/3a1e5da))
* Update meta ([7a16eba](https://github.com/microlinkhq/metascraper/commit/7a16eba))
* v3.10.7 ([47eac4c](https://github.com/microlinkhq/metascraper/commit/47eac4c))

## <small>3.10.6 (2018-04-12)</small>

* Avoid extract video for non supported domains ([19792e6](https://github.com/microlinkhq/metascraper/commit/19792e6))
* Update Changelog ([ab464ac](https://github.com/microlinkhq/metascraper/commit/ab464ac))
* v3.10.6 ([4a80b36](https://github.com/microlinkhq/metascraper/commit/4a80b36))

## <small>3.10.5 (2018-04-11)</small>

* Ensure to resolve a valid logo url ([e004596](https://github.com/microlinkhq/metascraper/commit/e004596))
* Update Changelog ([5727dde](https://github.com/microlinkhq/metascraper/commit/5727dde))
* Update README.md ([7ad710d](https://github.com/microlinkhq/metascraper/commit/7ad710d))
* v3.10.5 ([71ff1f9](https://github.com/microlinkhq/metascraper/commit/71ff1f9))

## <small>3.10.4 (2018-04-10)</small>

* Extract more video fields ([69f40c5](https://github.com/microlinkhq/metascraper/commit/69f40c5))
* Update Changelog ([a67e147](https://github.com/microlinkhq/metascraper/commit/a67e147))
* v3.10.4 ([754fc1c](https://github.com/microlinkhq/metascraper/commit/754fc1c))

## <small>3.10.3 (2018-04-08)</small>

* Ensure to return a http protocol url ([f1595f1](https://github.com/microlinkhq/metascraper/commit/f1595f1))
* Update Changelog ([ded6cc4](https://github.com/microlinkhq/metascraper/commit/ded6cc4))
* v3.10.3 ([f5cc2b1](https://github.com/microlinkhq/metascraper/commit/f5cc2b1))

## <small>3.10.2 (2018-04-08)</small>

* Improve mp4 detection ([4f7f26b](https://github.com/microlinkhq/metascraper/commit/4f7f26b))
* Update Changelog ([0f66a1b](https://github.com/microlinkhq/metascraper/commit/0f66a1b))
* Update README.md ([3fedeaa](https://github.com/microlinkhq/metascraper/commit/3fedeaa))
* v3.10.2 ([c4aa6b6](https://github.com/microlinkhq/metascraper/commit/c4aa6b6))

## <small>3.10.1 (2018-04-08)</small>

* Change implementation ([b14e3a0](https://github.com/microlinkhq/metascraper/commit/b14e3a0))
* Update Changelog ([bd7dc2d](https://github.com/microlinkhq/metascraper/commit/bd7dc2d))
* v3.10.1 ([fe3320c](https://github.com/microlinkhq/metascraper/commit/fe3320c))

## 3.10.0 (2018-04-07)

* Add metascraper-social-video (#79) ([51959cf](https://github.com/microlinkhq/metascraper/commit/51959cf)), closes [#79](https://github.com/microlinkhq/metascraper/issues/79)
* Ensure to concat rules as array ([dff7a6d](https://github.com/microlinkhq/metascraper/commit/dff7a6d))
* Refactor and expose internal method ([ab0a1ac](https://github.com/microlinkhq/metascraper/commit/ab0a1ac))
* Update Changelog ([1a88468](https://github.com/microlinkhq/metascraper/commit/1a88468))
* v3.10.0 ([f8e5ed5](https://github.com/microlinkhq/metascraper/commit/f8e5ed5))

## <small>3.9.3 (2018-03-29)</small>

* Add copy clipboard button ([8ad33bb](https://github.com/microlinkhq/metascraper/commit/8ad33bb))
* Avoid sort url query params ([4fb8095](https://github.com/microlinkhq/metascraper/commit/4fb8095))
* Remove unnecessary code ([bd6e970](https://github.com/microlinkhq/metascraper/commit/bd6e970))
* Update Changelog ([cb89351](https://github.com/microlinkhq/metascraper/commit/cb89351))
* Update index.html ([e392c60](https://github.com/microlinkhq/metascraper/commit/e392c60))
* v3.9.3 ([b3e562d](https://github.com/microlinkhq/metascraper/commit/b3e562d))

## <small>3.9.2 (2018-02-22)</small>

* Call getValue() correctly ([afe0915](https://github.com/microlinkhq/metascraper/commit/afe0915))
* Fix badge ([fd6d2b0](https://github.com/microlinkhq/metascraper/commit/fd6d2b0))
* Fix lint ([c1eb1ef](https://github.com/microlinkhq/metascraper/commit/c1eb1ef))
* Only return first title element value ([da30009](https://github.com/microlinkhq/metascraper/commit/da30009))
* Update Changelog ([672ebef](https://github.com/microlinkhq/metascraper/commit/672ebef))
* Update deps ([327eea8](https://github.com/microlinkhq/metascraper/commit/327eea8))
* v3.9.2 ([a9c94bc](https://github.com/microlinkhq/metascraper/commit/a9c94bc))

## <small>3.9.1 (2018-02-17)</small>

* Fix resolve absolute video URL ([97a8026](https://github.com/microlinkhq/metascraper/commit/97a8026))
* Update Changelog ([96b5d84](https://github.com/microlinkhq/metascraper/commit/96b5d84))
* v3.9.1 ([44a2d29](https://github.com/microlinkhq/metascraper/commit/44a2d29))

## 3.9.0 (2018-02-13)

* Add missing test script ([c594242](https://github.com/microlinkhq/metascraper/commit/c594242))
* Get the highest image size ([63ce77d](https://github.com/microlinkhq/metascraper/commit/63ce77d))
* Omit date from tests ([7511145](https://github.com/microlinkhq/metascraper/commit/7511145))
* Remove unnecessary dependencies ([21f2a1f](https://github.com/microlinkhq/metascraper/commit/21f2a1f))
* Support async logic into rules set ([06fa950](https://github.com/microlinkhq/metascraper/commit/06fa950))
* Update Changelog ([759b538](https://github.com/microlinkhq/metascraper/commit/759b538))
* Update test mock ([a4c6c54](https://github.com/microlinkhq/metascraper/commit/a4c6c54))
* v3.9.0 ([41aa1bc](https://github.com/microlinkhq/metascraper/commit/41aa1bc))

## 3.8.0 (2018-02-11)

* Add metascraper video as default rules set ([d14e1e1](https://github.com/microlinkhq/metascraper/commit/d14e1e1))
* Avoid mutation ([f1d380c](https://github.com/microlinkhq/metascraper/commit/f1d380c))
* Extract .getSuffix method ([34f8565](https://github.com/microlinkhq/metascraper/commit/34f8565))
* Refactor URL helpers ([4869eaf](https://github.com/microlinkhq/metascraper/commit/4869eaf))
* Update Changelog ([3161f79](https://github.com/microlinkhq/metascraper/commit/3161f79))
* v3.8.0 ([dfb6d4a](https://github.com/microlinkhq/metascraper/commit/dfb6d4a))

## <small>3.7.3 (2018-02-08)</small>

* Add metascraper-lang tests ([c5f73bb](https://github.com/microlinkhq/metascraper/commit/c5f73bb))
* Ensure get lang only for amazon urls ([24d5a19](https://github.com/microlinkhq/metascraper/commit/24d5a19))
* Remove unnecessary file ([c2e90ce](https://github.com/microlinkhq/metascraper/commit/c2e90ce))
* Update Changelog ([66a7424](https://github.com/microlinkhq/metascraper/commit/66a7424))
* Update timestamp ([979c538](https://github.com/microlinkhq/metascraper/commit/979c538))
* v3.7.3 ([fe11521](https://github.com/microlinkhq/metascraper/commit/fe11521))

## <small>3.7.2 (2018-02-04)</small>

* Fix get video extension from url ([b98d2db](https://github.com/microlinkhq/metascraper/commit/b98d2db))
* Update Changelog ([fa47e32](https://github.com/microlinkhq/metascraper/commit/fa47e32))
* v3.7.2 ([498a0d5](https://github.com/microlinkhq/metascraper/commit/498a0d5))

## <small>3.7.1 (2018-02-04)</small>

* Ensure video is an absolute video url ([b193dcd](https://github.com/microlinkhq/metascraper/commit/b193dcd))
* Update Changelog ([b3cac2a](https://github.com/microlinkhq/metascraper/commit/b3cac2a))
* v3.7.1 ([c839265](https://github.com/microlinkhq/metascraper/commit/c839265))

## 3.7.0 (2018-02-03)

* Expose load and autoload methods ([327fae4](https://github.com/microlinkhq/metascraper/commit/327fae4))
* Update Changelog ([3951637](https://github.com/microlinkhq/metascraper/commit/3951637))
* Update docs ([b75dc59](https://github.com/microlinkhq/metascraper/commit/b75dc59))
* Update tests ([274cb27](https://github.com/microlinkhq/metascraper/commit/274cb27))
* v3.7.0 ([4c62dce](https://github.com/microlinkhq/metascraper/commit/4c62dce))

## <small>3.6.4 (2018-02-01)</small>

* Update Changelog ([caa6855](https://github.com/microlinkhq/metascraper/commit/caa6855))
* Update get-video-id dependency ([fc0bf94](https://github.com/microlinkhq/metascraper/commit/fc0bf94))
* v3.6.4 ([eed68e0](https://github.com/microlinkhq/metascraper/commit/eed68e0))

## <small>3.6.3 (2018-01-30)</small>

* Update Changelog ([09efd46](https://github.com/microlinkhq/metascraper/commit/09efd46))
* Use src poster value as image ([d2e16c3](https://github.com/microlinkhq/metascraper/commit/d2e16c3))
* v3.6.3 ([53e1461](https://github.com/microlinkhq/metascraper/commit/53e1461))

## <small>3.6.2 (2018-01-28)</small>

* Avoid repeat parsing steps ([566f9d1](https://github.com/microlinkhq/metascraper/commit/566f9d1))
* Update Changelog ([2d1cb53](https://github.com/microlinkhq/metascraper/commit/2d1cb53))
* Update README.md ([56409d1](https://github.com/microlinkhq/metascraper/commit/56409d1))
* v3.6.2 ([2653c7d](https://github.com/microlinkhq/metascraper/commit/2653c7d))
* docs(readme): add Greenkeeper badge ([777f511](https://github.com/microlinkhq/metascraper/commit/777f511))

## <small>3.6.1 (2018-01-23)</small>

* Add og:video test ([1ced9f9](https://github.com/microlinkhq/metascraper/commit/1ced9f9))
* Update Changelog ([011fae2](https://github.com/microlinkhq/metascraper/commit/011fae2))
* v3.6.1 ([d80789e](https://github.com/microlinkhq/metascraper/commit/d80789e))

## 3.6.0 (2018-01-23)

* Add metascraper-video first approach ([79e98c9](https://github.com/microlinkhq/metascraper/commit/79e98c9))
* Check upgrade package dependencies before publish ([5c70cdb](https://github.com/microlinkhq/metascraper/commit/5c70cdb))
* Ensure output is an object ([dbfac33](https://github.com/microlinkhq/metascraper/commit/dbfac33))
* Extract removeBy into titleize helper ([627abfc](https://github.com/microlinkhq/metascraper/commit/627abfc))
* Normalize meta property tag ([df96522](https://github.com/microlinkhq/metascraper/commit/df96522))
* Remove date from snapshot ([818fa90](https://github.com/microlinkhq/metascraper/commit/818fa90))
* Update Changelog ([b5749c3](https://github.com/microlinkhq/metascraper/commit/b5749c3))
* Update deps ([281088f](https://github.com/microlinkhq/metascraper/commit/281088f))
* v3.6.0 ([c28a942](https://github.com/microlinkhq/metascraper/commit/c28a942))

## 3.5.0 (2018-01-23)

* Add METASCRAPER_CWD tests and documentation ([73be24f](https://github.com/microlinkhq/metascraper/commit/73be24f)), closes [#52](https://github.com/microlinkhq/metascraper/issues/52)
* Add metascraper-youtube ([a043f93](https://github.com/microlinkhq/metascraper/commit/a043f93))
* Add missing dep ([31122be](https://github.com/microlinkhq/metascraper/commit/31122be))
* Add YouTube rules package ([4749216](https://github.com/microlinkhq/metascraper/commit/4749216))
* Adjust style ([272c2a3](https://github.com/microlinkhq/metascraper/commit/272c2a3))
* Avoid get first directly, use .getValue helper ([12dd21e](https://github.com/microlinkhq/metascraper/commit/12dd21e))
* Avoid non deterministic date ([3fc6130](https://github.com/microlinkhq/metascraper/commit/3fc6130))
* Docs tweaks ([9dac9f6](https://github.com/microlinkhq/metascraper/commit/9dac9f6))
* Move soundcloud test ([ab03d97](https://github.com/microlinkhq/metascraper/commit/ab03d97))
* Refactor ([a7dea20](https://github.com/microlinkhq/metascraper/commit/a7dea20))
* Remove browser mention ([6cb0d73](https://github.com/microlinkhq/metascraper/commit/6cb0d73))
* Remove unnecessary deps ([ddf4384](https://github.com/microlinkhq/metascraper/commit/ddf4384))
* Update ([d246295](https://github.com/microlinkhq/metascraper/commit/d246295))
* Update README.md ([c8609cd](https://github.com/microlinkhq/metascraper/commit/c8609cd))
* Update scripts ([8b158e0](https://github.com/microlinkhq/metascraper/commit/8b158e0))
* Update testing setup ([ba6253c](https://github.com/microlinkhq/metascraper/commit/ba6253c))
* Update testing setup ([d75c74f](https://github.com/microlinkhq/metascraper/commit/d75c74f))
* Update toc ([853f8d3](https://github.com/microlinkhq/metascraper/commit/853f8d3))
* v3.5.0 ([88a1e6f](https://github.com/microlinkhq/metascraper/commit/88a1e6f))

## <small>3.4.3 (2017-12-31)</small>

* Improve author & description accuracy ([7e14b48](https://github.com/microlinkhq/metascraper/commit/7e14b48))
* Refactor ([447280c](https://github.com/microlinkhq/metascraper/commit/447280c))
* v3.4.3 ([9ca8926](https://github.com/microlinkhq/metascraper/commit/9ca8926))

## <small>3.4.2 (2017-12-30)</small>

* Add `metascraper-lang` as part of defaults rule sets ([5ec9472](https://github.com/microlinkhq/metascraper/commit/5ec9472))
* Add get language from amazon urls ([f6de069](https://github.com/microlinkhq/metascraper/commit/f6de069))
* Update Changelog ([38ce74c](https://github.com/microlinkhq/metascraper/commit/38ce74c))
* v3.4.2 ([df4f572](https://github.com/microlinkhq/metascraper/commit/df4f572))

## <small>3.4.1 (2017-12-29)</small>

* Ensure url is string ([4402622](https://github.com/microlinkhq/metascraper/commit/4402622))
* Update changelog ([ad5efe8](https://github.com/microlinkhq/metascraper/commit/ad5efe8))
* Update README.md ([f875152](https://github.com/microlinkhq/metascraper/commit/f875152))
* v3.4.1 ([d13dfb8](https://github.com/microlinkhq/metascraper/commit/d13dfb8))

## 3.4.0 (2017-12-29)

* Add a.co amazon urls ([eb75363](https://github.com/microlinkhq/metascraper/commit/eb75363))
* Add language property ([656bb97](https://github.com/microlinkhq/metascraper/commit/656bb97)), closes [#45](https://github.com/microlinkhq/metascraper/issues/45)
* Add missing readme ([76201b0](https://github.com/microlinkhq/metascraper/commit/76201b0))
* Avoid non deterministic tests ([d63d5aa](https://github.com/microlinkhq/metascraper/commit/d63d5aa))
* Ensure favicon path is absolute ([266b404](https://github.com/microlinkhq/metascraper/commit/266b404))
* Refactor ([3a412be](https://github.com/microlinkhq/metascraper/commit/3a412be))
* Remove coveralls as dev dependency ([2aab9e7](https://github.com/microlinkhq/metascraper/commit/2aab9e7))
* Tweaks ([2ea632f](https://github.com/microlinkhq/metascraper/commit/2ea632f))
* Update Changelog ([f2bee3d](https://github.com/microlinkhq/metascraper/commit/f2bee3d))
* v3.4.0 ([3f73396](https://github.com/microlinkhq/metascraper/commit/3f73396))

## 3.3.0 (2017-12-20)

* Add indidivual package doc ([253ca09](https://github.com/microlinkhq/metascraper/commit/253ca09))
* Add more tests ([e7143f6](https://github.com/microlinkhq/metascraper/commit/e7143f6))
* Ensure to resolve absolute path ([70b03bb](https://github.com/microlinkhq/metascraper/commit/70b03bb))
* Refactor url helpers ([9da1325](https://github.com/microlinkhq/metascraper/commit/9da1325))
* Regenerate changelog ([9c314e5](https://github.com/microlinkhq/metascraper/commit/9c314e5))
* Resolve closest node_modules folder ([13a5498](https://github.com/microlinkhq/metascraper/commit/13a5498))
* Update package urls ([5ed88e5](https://github.com/microlinkhq/metascraper/commit/5ed88e5))
* Use ~ version ([895a0bd](https://github.com/microlinkhq/metascraper/commit/895a0bd))
* v3.3.0 ([4eabdec](https://github.com/microlinkhq/metascraper/commit/4eabdec))

## 3.2.0 (2017-12-19)

* Add build command ([8a23e81](https://github.com/microlinkhq/metascraper/commit/8a23e81))
* Add clearbit-logo tests ([3e87ec4](https://github.com/microlinkhq/metascraper/commit/3e87ec4))
* Add metascraper amazon ([daa7c11](https://github.com/microlinkhq/metascraper/commit/daa7c11))
* Add missing dep ([03c970a](https://github.com/microlinkhq/metascraper/commit/03c970a))
* Add missing dependency ([eae7d9a](https://github.com/microlinkhq/metascraper/commit/eae7d9a))
* Add npmrc ([6e72266](https://github.com/microlinkhq/metascraper/commit/6e72266))
* Concat specific rules first ([9ecc857](https://github.com/microlinkhq/metascraper/commit/9ecc857))
* Customize selection color ([a336d9a](https://github.com/microlinkhq/metascraper/commit/a336d9a))
* Extract fixed favicon value into separate package ([7a5619f](https://github.com/microlinkhq/metascraper/commit/7a5619f))
* Extract titleize into helpers ([ae3a515](https://github.com/microlinkhq/metascraper/commit/ae3a515))
* Fix badge style ([c17b46d](https://github.com/microlinkhq/metascraper/commit/c17b46d))
* Fix test ([1757ff1](https://github.com/microlinkhq/metascraper/commit/1757ff1))
* Improve docs ([9b00438](https://github.com/microlinkhq/metascraper/commit/9b00438))
* Remove unnecessary badges ([7ab34eb](https://github.com/microlinkhq/metascraper/commit/7ab34eb))
* Resolve package properly ([e61d33f](https://github.com/microlinkhq/metascraper/commit/e61d33f))
* Setup better DX ([2c47bfa](https://github.com/microlinkhq/metascraper/commit/2c47bfa))
* Titleize description without capitalization ([048d398](https://github.com/microlinkhq/metascraper/commit/048d398))
* Tweak doc style ([ffd57f1](https://github.com/microlinkhq/metascraper/commit/ffd57f1))
* Unify changelog ([8f0c23e](https://github.com/microlinkhq/metascraper/commit/8f0c23e))
* Update changelog ([bc9d757](https://github.com/microlinkhq/metascraper/commit/bc9d757))
* Update lint staged hooks ([9ed1812](https://github.com/microlinkhq/metascraper/commit/9ed1812))
* Update plugins directory ([d989c14](https://github.com/microlinkhq/metascraper/commit/d989c14))
* Update test ([2f327d9](https://github.com/microlinkhq/metascraper/commit/2f327d9))
* Update tests snapshot ([93bb754](https://github.com/microlinkhq/metascraper/commit/93bb754))
* v3.2.0 ([7cead99](https://github.com/microlinkhq/metascraper/commit/7cead99))

## 3.1.0 (2017-12-17)

* Add metasraper-soundcloud ([9814253](https://github.com/microlinkhq/metascraper/commit/9814253))
* Add publish script ([b96eb09](https://github.com/microlinkhq/metascraper/commit/b96eb09))
* Add soundcloud example ([1b3aa93](https://github.com/microlinkhq/metascraper/commit/1b3aa93))
* Fix linter ([d1ce9ea](https://github.com/microlinkhq/metascraper/commit/d1ce9ea))
* Improve plugins interface ([563c583](https://github.com/microlinkhq/metascraper/commit/563c583))
* Remove unnecessary test ([7b7d249](https://github.com/microlinkhq/metascraper/commit/7b7d249))
* Remove version from pkg ([9acc123](https://github.com/microlinkhq/metascraper/commit/9acc123))
* Update docs ([03d29e0](https://github.com/microlinkhq/metascraper/commit/03d29e0))
* v3.1.0 ([578ef2a](https://github.com/microlinkhq/metascraper/commit/578ef2a))

## 3.0.0 (2017-12-15)

* Add CNAME ([a5a1b59](https://github.com/microlinkhq/metascraper/commit/a5a1b59))
* Add custom travis install ([5768cbf](https://github.com/microlinkhq/metascraper/commit/5768cbf))
* Add design assets ([2f1a19b](https://github.com/microlinkhq/metascraper/commit/2f1a19b))
* Add documentation site ([2bb6933](https://github.com/microlinkhq/metascraper/commit/2bb6933))
* Add lerna debug into gitignore ([bbf5ea9](https://github.com/microlinkhq/metascraper/commit/bbf5ea9))
* Add metascraper clearbit logo package ([4ab612b](https://github.com/microlinkhq/metascraper/commit/4ab612b))
* Add plugins documentation ([e37a4ee](https://github.com/microlinkhq/metascraper/commit/e37a4ee))
* Add plugins documentation ([6af5082](https://github.com/microlinkhq/metascraper/commit/6af5082))
* Add possibility to load rules from config file ([71b83b3](https://github.com/microlinkhq/metascraper/commit/71b83b3))
* Add support for plugins ([f065096](https://github.com/microlinkhq/metascraper/commit/f065096))
* Be possible specify config cwd ([8b34f50](https://github.com/microlinkhq/metascraper/commit/8b34f50))
* Migrate into monorepo ([1bf8ee6](https://github.com/microlinkhq/metascraper/commit/1bf8ee6))
* Optimize assets ([3ac8a88](https://github.com/microlinkhq/metascraper/commit/3ac8a88))
* Refactor to be more readable ([c85c9b8](https://github.com/microlinkhq/metascraper/commit/c85c9b8))
* Setup travis ([b87bd58](https://github.com/microlinkhq/metascraper/commit/b87bd58))
* Support load config ([329452b](https://github.com/microlinkhq/metascraper/commit/329452b))
* Update TOC ([2edb17c](https://github.com/microlinkhq/metascraper/commit/2edb17c))
* v3.0.0 ([6df48b3](https://github.com/microlinkhq/metascraper/commit/6df48b3))

## 2.0.0 (2017-12-11)

* Add anandtech case ([da392f6](https://github.com/microlinkhq/metascraper/commit/da392f6))
* Add arstechnica case ([0c27159](https://github.com/microlinkhq/metascraper/commit/0c27159))
* Add astier case ([fdebba6](https://github.com/microlinkhq/metascraper/commit/fdebba6))
* Add atlasobscura case ([d2a8f22](https://github.com/microlinkhq/metascraper/commit/d2a8f22))
* Add bbc case ([30f2cff](https://github.com/microlinkhq/metascraper/commit/30f2cff))
* Add bench ([57ddb65](https://github.com/microlinkhq/metascraper/commit/57ddb65))
* Add env for testing ([366eda1](https://github.com/microlinkhq/metascraper/commit/366eda1))
* Add favicon support ([f413a31](https://github.com/microlinkhq/metascraper/commit/f413a31))
* Add github case ([f9cb980](https://github.com/microlinkhq/metascraper/commit/f9cb980))
* Add GitLab conf ([fe3df07](https://github.com/microlinkhq/metascraper/commit/fe3df07))
* Add googleblog case ([bb76141](https://github.com/microlinkhq/metascraper/commit/bb76141))
* Add html sanitization ([818a19b](https://github.com/microlinkhq/metascraper/commit/818a19b))
* Add instagram ([2522915](https://github.com/microlinkhq/metascraper/commit/2522915))
* Add issue template ([8967e15](https://github.com/microlinkhq/metascraper/commit/8967e15))
* Add linkedin company profile ([a103ea4](https://github.com/microlinkhq/metascraper/commit/a103ea4))
* Add logo support ([1ad56ae](https://github.com/microlinkhq/metascraper/commit/1ad56ae))
* Add meta and new docs ([96a5601](https://github.com/microlinkhq/metascraper/commit/96a5601))
* Add missing rules ([26d299b](https://github.com/microlinkhq/metascraper/commit/26d299b))
* Add missing timestamp selector ([aebe5ef](https://github.com/microlinkhq/metascraper/commit/aebe5ef))
* add nytimes case ([194a71a](https://github.com/microlinkhq/metascraper/commit/194a71a))
* Add pikabu test ([4a27d08](https://github.com/microlinkhq/metascraper/commit/4a27d08))
* Add prettier ([d93dd39](https://github.com/microlinkhq/metascraper/commit/d93dd39))
* Add req-all dep ([9da03a5](https://github.com/microlinkhq/metascraper/commit/9da03a5))
* Add smart quotes ([61a4574](https://github.com/microlinkhq/metascraper/commit/61a4574))
* Add the guardian case ([1c9068e](https://github.com/microlinkhq/metascraper/commit/1c9068e))
* Add ToC ([d6d7a6c](https://github.com/microlinkhq/metascraper/commit/d6d7a6c))
* Add twitter case ([cd42526](https://github.com/microlinkhq/metascraper/commit/cd42526))
* Add url and html as required options ([a285914](https://github.com/microlinkhq/metascraper/commit/a285914))
* Add vimeo test ([3e9eff2](https://github.com/microlinkhq/metascraper/commit/3e9eff2))
* Add Wikipedia case ([7c37449](https://github.com/microlinkhq/metascraper/commit/7c37449))
* Add wired case ([fefd105](https://github.com/microlinkhq/metascraper/commit/fefd105))
* Add youtube case ([486a964](https://github.com/microlinkhq/metascraper/commit/486a964))
* Automatize snapshots ([d7a640c](https://github.com/microlinkhq/metascraper/commit/d7a640c))
* clean a tags ([aea5787](https://github.com/microlinkhq/metascraper/commit/aea5787))
* Delete migration script ([108e79c](https://github.com/microlinkhq/metascraper/commit/108e79c))
* Extract url helpers into utils ([efd5694](https://github.com/microlinkhq/metascraper/commit/efd5694))
* Fix author ([65de0ce](https://github.com/microlinkhq/metascraper/commit/65de0ce))
* Fix output date ([6c572f9](https://github.com/microlinkhq/metascraper/commit/6c572f9))
* Fix output dates ([5bf8d93](https://github.com/microlinkhq/metascraper/commit/5bf8d93))
* Fix test ([3b04f96](https://github.com/microlinkhq/metascraper/commit/3b04f96))
* Fix test ([f58cccd](https://github.com/microlinkhq/metascraper/commit/f58cccd))
* Fix test ([6149cde](https://github.com/microlinkhq/metascraper/commit/6149cde))
* Fix test ([7039590](https://github.com/microlinkhq/metascraper/commit/7039590))
* Fix typo ([e2138bd](https://github.com/microlinkhq/metascraper/commit/e2138bd))
* Improve author connector ([a8ae1aa](https://github.com/microlinkhq/metascraper/commit/a8ae1aa))
* Improve docs ([9676b93](https://github.com/microlinkhq/metascraper/commit/9676b93))
* Improve get url value ([5020eb5](https://github.com/microlinkhq/metascraper/commit/5020eb5))
* Improve logo detection ([3040379](https://github.com/microlinkhq/metascraper/commit/3040379))
* Improve logo detection ([64d439a](https://github.com/microlinkhq/metascraper/commit/64d439a))
* Merge favicon into logo ([d2d66fb](https://github.com/microlinkhq/metascraper/commit/d2d66fb))
* Merge props correctly ([32b9610](https://github.com/microlinkhq/metascraper/commit/32b9610))
* Migrate from gitlab to travis ([6e6f70a](https://github.com/microlinkhq/metascraper/commit/6e6f70a))
* Pretty ([1892ea5](https://github.com/microlinkhq/metascraper/commit/1892ea5))
* Publisher refactor ([76bb282](https://github.com/microlinkhq/metascraper/commit/76bb282))
* Refactor ([e9df18f](https://github.com/microlinkhq/metascraper/commit/e9df18f))
* Refactor ([cef0f1e](https://github.com/microlinkhq/metascraper/commit/cef0f1e))
* Refactor ([20eee39](https://github.com/microlinkhq/metascraper/commit/20eee39))
* Refactor author ([760b503](https://github.com/microlinkhq/metascraper/commit/760b503))
* Refactor date ([ae355f3](https://github.com/microlinkhq/metascraper/commit/ae355f3))
* Refactor description ([2d1ae48](https://github.com/microlinkhq/metascraper/commit/2d1ae48))
* Refactor image ([6eb017f](https://github.com/microlinkhq/metascraper/commit/6eb017f))
* Refactor testing ([e120498](https://github.com/microlinkhq/metascraper/commit/e120498))
* Refactor testing scaffold ([31e5d02](https://github.com/microlinkhq/metascraper/commit/31e5d02))
* Refactor url ([2337f70](https://github.com/microlinkhq/metascraper/commit/2337f70))
* Release 2.0.0 ([3a81306](https://github.com/microlinkhq/metascraper/commit/3a81306))
* Remove callback interface ([7a1ef68](https://github.com/microlinkhq/metascraper/commit/7a1ef68))
* Remove debug ([fab5432](https://github.com/microlinkhq/metascraper/commit/fab5432))
* Remove duplicate field ([e3566ff](https://github.com/microlinkhq/metascraper/commit/e3566ff))
* Remove node6 build ([95b9f67](https://github.com/microlinkhq/metascraper/commit/95b9f67))
* Remove non tested lines ([1fcaa50](https://github.com/microlinkhq/metascraper/commit/1fcaa50))
* Remove npmignore ([a24aaa9](https://github.com/microlinkhq/metascraper/commit/a24aaa9))
* Remove unnecessary code ([c19f8ff](https://github.com/microlinkhq/metascraper/commit/c19f8ff))
* Remove whitespaces from title ([b7ea017](https://github.com/microlinkhq/metascraper/commit/b7ea017))
* Rename branding ([a811e7a](https://github.com/microlinkhq/metascraper/commit/a811e7a))
* Rename the-washington-post → washington-post ([9967f1e](https://github.com/microlinkhq/metascraper/commit/9967f1e))
* Setup depdendencies ([40206ca](https://github.com/microlinkhq/metascraper/commit/40206ca))
* Support resolve URL ([dbdba26](https://github.com/microlinkhq/metascraper/commit/dbdba26))
* Support URL ([9bb261d](https://github.com/microlinkhq/metascraper/commit/9bb261d))
* Tweak ([28cf2b9](https://github.com/microlinkhq/metascraper/commit/28cf2b9))
* Tweaks ([1d7ee60](https://github.com/microlinkhq/metascraper/commit/1d7ee60))
* Update ([d509c8a](https://github.com/microlinkhq/metascraper/commit/d509c8a))
* Update dependencies ([dbb54e6](https://github.com/microlinkhq/metascraper/commit/dbb54e6))
* Update deps ([828d908](https://github.com/microlinkhq/metascraper/commit/828d908))
* Update image url ([33d99bf](https://github.com/microlinkhq/metascraper/commit/33d99bf))
* Update license ([84c0588](https://github.com/microlinkhq/metascraper/commit/84c0588))
* Update medium case ([84dbfe5](https://github.com/microlinkhq/metascraper/commit/84dbfe5))
* Update nullable URL's ([cc1d147](https://github.com/microlinkhq/metascraper/commit/cc1d147))
* Update README.md ([e9b8858](https://github.com/microlinkhq/metascraper/commit/e9b8858))
* Use mocha for testing ([07967ca](https://github.com/microlinkhq/metascraper/commit/07967ca))
* WIP ([e3120a2](https://github.com/microlinkhq/metascraper/commit/e3120a2))
* docs(readme): add Greenkeeper badge ([5e92ea7](https://github.com/microlinkhq/metascraper/commit/5e92ea7))
