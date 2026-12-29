<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-manifest</strong>: Metascraper integration for detecting PWA Web app.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-manifest --save
```

## API

### metascraper-manifest([options])

#### options

##### gotOpts

Type: `object`

Any option provided here will be passed to [got 16](https://github.com/sindresorhus/got#documentation). `timeout` and `retry` are objects there, and got refuses an option it does not know, which leaves the fields that need the request empty.

A URL on a private, loopback or link-local address, or one that redirects there, is not requested, so a scraped page cannot reach your internal network. Pass an `agent` or a `dnsLookup` of your own to decide which addresses are allowed; it then replaces this check.

##### keyvOpts

Type: `object`

Any option provided here will passed to [@keyvhq/memoize#options](https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions).

## License

**metascraper-manifest** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
