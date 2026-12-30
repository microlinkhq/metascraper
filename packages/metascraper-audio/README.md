<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-audio</strong>: Get audio property from HTML markup.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-audio --save
```

## API

### metascraper-audio([options])

#### options

##### getIframe

Type: `function`<br>
Default: loads the iframe in a worker, up to 5 MB, without running its scripts and only from public addresses

An iframe on a private, loopback or link-local address, or one that redirects there, gives no result, so a scraped page cannot reach your internal network. To read players hosted on your own network, pass a `getIframe` that allows them.

The default connects directly: `NODE_USE_ENV_PROXY` is not read. Behind a proxy, pass a `getIframe` that uses it and refuses private addresses.

A player that sets its media address by script gives no result with the default. To support one, pass a `getIframe` that renders the page in an isolated browser. Never run the scripts of a page with jsdom: it is not a sandbox, so they can reach Node.js.

It will be called as `getIframe(url, $, { src })` to load the document behind an iframe or `twitter:player` URL present into the HTML, where `src` is that absolute URL. It returns a cheerio instance, or a `Promise` of one. Each `src` is loaded once per page by this plugin instance; another plugin, such as metascraper-video, loads it again.

## License

**metascraper-audio** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
