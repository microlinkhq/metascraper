<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-description</strong>: Get description property from HTML markup.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-description --save
```

## API

### metascraper-description([options])

#### options

##### truncateLength

Type: `number`<br>
Default: `Number.MAX_SAFE_INTEGER`

Truncate the value extracted to a maximum size.

##### ellipsis

Type: `string`<br>
Default: `'…'`

Appended to a truncated description, and replaces a trailing `...` or `..`.

##### removeBy

Type: `boolean`<br>
Default: `false`

Remove a leading "By" byline, such as `By Jane Doe`, or, when there is none, the first `@`, so `post by @jane` becomes `post by jane`.

##### removeSeparator

Type: `boolean`<br>
Default: `false`

Keep only the text before the first separator (`|`, `-`, `/`, `•` or `—`), so `Great article | My Site` becomes `Great article`.

##### capitalize

Type: `boolean`<br>
Default: `false`

Capitalize the description with [microsoft-capitalize](https://github.com/Kikobeats/microsoft-capitalize), for example `hello world` becomes `Hello world`.

## License

**metascraper-description** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
