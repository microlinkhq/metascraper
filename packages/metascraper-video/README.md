<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-video</strong>: Get video property from HTML markup.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-video --save
```

## API

### metascraper-video([options])

#### options

##### gotOpts

Type: `object`

Any option provided here will passed to [got#options](https://github.com/sindresorhus/got#options).

##### keyvOpts

Type: `object`

Any option provided here will passed to [@keyvhq/memoize#options](https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions).

##### playlists

Type: `boolean`<br>
Default: `true`

Whether `video` may be a streaming playlist: an HLS `.m3u8`, DASH `.mpd` or HDS `.f4m` manifest, or a URL with no media extension whose type ends in `m3u8`. With `true`, the Open Graph and JSON-LD rules read only their first candidate, and the `<video>` and `<source>` rules answer the first element that is a video. With `false`, each rule reads its candidates in order and answers the first video file that is not a playlist: every `og:video:secure_url`, `og:video:url`, `og:video` and `twitter:player:stream` tag, every JSON-LD `contentUrl`, direct or nested, and each `<video>` and `<source>`. An iframe that only names a playlist gives no video:

```js
const rules = require('metascraper-video')({ playlists: false })
```

## License

**metascraper-video** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
