<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-iframe</strong>: Get iframe for embedding content for the supported providers.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-iframe --save
```

## Supported providers

The library will check for iframe presence using different techniques:

- **HTML markup**: Looking for oEmbed links presence via `application/json+oembed`/`text/xml+oembed` selectors.
- **oEmbed providers**: Consulting provider that implements [oembed.com](https://oembed.com/) via [oembed-spec](https://github.com/microlinkhq/oembed-spec).
- **Twitter iframe**: Checking for `twitter:player` presence, meaning the target URL impementes [Twitter Player Card spec](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/player-card#:~:text=%C2%A0-,Reference,-Card%20Property). The player resolves against the page URL, and only an `http` or `https` player is embedded.

## API

### metascraper-iframe([options])

#### options

##### gotOpts

Type: `object`

Any option provided here will be passed to [got 16](https://github.com/sindresorhus/got#documentation). `timeout` and `retry` are objects there, and got refuses an option it does not know, which leaves the fields that need the request empty.

A URL on a private, loopback or link-local address, or one that redirects there, is not requested, so a scraped page cannot reach your internal network. To decide yourself which addresses are allowed, pass a `dnsLookup`, a `createConnection`, or both an `agent.http` and an `agent.https`; any of them replaces this check. With only one of the two agents, an address written in the URL is still refused on both protocols, and so is a name the agent resolves with the lookup it is given. An agent that resolves names itself, such as a proxy agent, or that reuses a socket skips that lookup, so do not share it with requests to your internal services. The same applies to a `cache`: got answers from it without connecting.

The check needs its own `agent`, so these requests use HTTP/1.1 even with `http2: true`, `NODE_USE_ENV_PROXY` is not read, and `dnsCache: true` does not cache. Behind a proxy, pass its `agent`: the proxy then resolves the names, so it has to refuse the private ones. `enableUnixSockets: true` has no effect. To cache DNS answers, pass a [cacheable-lookup](https://github.com/szmarczak/cacheable-lookup) instance as `dnsCache`.

## License

**metascraper-iframe** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
