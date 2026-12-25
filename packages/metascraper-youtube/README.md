<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-youtube</strong>: Metascraper integration with YouTube.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-youtube --save
```

## API

### metascraper-youtube([options])

#### options

##### gotOpts

Type: `object`

Any option provided here will be passed to [reachable-url](https://github.com/Kikobeats/reachable-url), which forwards it to [got 16](https://github.com/sindresorhus/got#documentation) when checking which thumbnail resolution exists. got refuses an option it does not know, and the URL then counts as not reachable.

## License

**metascraper-youtube** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
