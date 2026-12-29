<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-media-provider</strong>: Get specific video provider url (Facebook/Twitter/Vimeo/etc).</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-media-provider --save
```

## API

### metascraper-media-provider([options])

#### options

##### retry

Type: `number`<br>
Default: `2`

The maximum number of retries allowed to perform.

##### timeout

Type: `number`<br>
Default: `30000`

The maximum time allowed to wait until considering the request as timed out.

##### playlists

Type: `boolean`<br>
Default: `true`

Whether `audio` and `video` may be a streaming playlist: HLS `.m3u8`, DASH `.mpd`, HDS `.f4m`, or any other format yt-dlp fetches through a protocol other than `http` or `https`. With `true`, `audio` ranks playlists and plain files together, so a playlist with a higher bitrate wins over a file, and `video` picks the best MP4 served from an `https` URL that is not an `.m3u8` or `.mpd` manifest, whatever protocol yt-dlp reports for it, and falls back to the stream manifest only when none matches. With `false`, both are picked only among plain files and `video` never falls back to the stream manifest, so either is `undefined` when the provider serves the media only as a stream:

```js
const rules = require('metascraper-media-provider')({ playlists: false })
```

##### args

Type: `function`<br>
Default: `({ url, flags }) => ({ url, flags })`

It defines a function that will determine the arguments to be passed to [youtube-dl](youtube-dl):

```js
const args = ({ flags, url, retryCount }) => {
  flags.addHeader = [`referer:${url}`]
  return { url, flags }
}
```

##### run

Type: `function`<br>
Default: [youtube-dl-exec](https://github.com/microlinkhq/youtube-dl-exec)

It runs [youtube-dl](youtube-dl) with the `url`, the `flags` returned by `args` and the process options (`timeout` is the time left), and returns its JSON output. Use it to answer a failure with a different call:

```js
const youtubedl = require('youtube-dl-exec')

const run = async (url, flags, opts) => {
  const startedAt = Date.now()
  try {
    return await youtubedl(url, flags, opts)
  } catch (error) {
    const timeout = opts.timeout - (Date.now() - startedAt)
    if (!/not a bot/.test(error.stderr) || timeout <= 0) throw error
    return youtubedl(url, { ...flags, proxy: process.env.PROXY_URL }, { ...opts, timeout })
  }
}
```

## Private addresses

yt-dlp makes its own requests. It follows redirects and embedded players to any address, including private and loopback ones, and this package does not check them. If you run it on URLs you do not trust, block private addresses in the network it runs in, or use [`args`](#args) to set `flags.proxy` to a proxy that refuses them.

## License

**metascraper-media-provider** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
