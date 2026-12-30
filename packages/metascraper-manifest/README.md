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

Any option provided here will be passed to [got 16](https://github.com/sindresorhus/got#documentation). `timeout` and `retry` are objects there, and got refuses an option it does not know, which leaves the fields that need the request empty. `responseType` and `throwHttpErrors` are always the ones this package needs.

A URL on a private, loopback or link-local address, or one that redirects there, is not requested, so a scraped page cannot reach your internal network. To decide yourself which addresses are allowed, pass a `dnsLookup`, a `createConnection`, or both an `agent.http` and an `agent.https`; any of them replaces this check. With only one of the two agents, an address written in the URL is still refused on both protocols, and so is a name the agent resolves with the lookup it is given. An agent that resolves names itself, such as a proxy agent, or that reuses a socket skips that lookup, so do not share it with requests to your internal services. The same applies to a `cache`: got answers from it without connecting.

The check needs its own `agent`, so these requests use HTTP/1.1 even with `http2: true`, `NODE_USE_ENV_PROXY` is not read, and `dnsCache: true` does not cache. Behind a proxy, pass its `agent`: the proxy then resolves the names, so it has to refuse the private ones. `enableUnixSockets: true` has no effect. To cache DNS answers, pass a [cacheable-lookup](https://github.com/szmarczak/cacheable-lookup) instance as `dnsCache`.

##### keyvOpts

Type: `object`

Any option provided here will passed to [@keyvhq/memoize#options](https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions).

The manifest is cached per URL, and so is its absence. A failed download is cached for 5 minutes at most, or for the `ttl` of the cache when that is shorter, so the manifest is read again soon without asking a broken host on every page:

| Manifest download | Cached |
| ------ | ------ |
| A manifest | yes |
| A status not listed below, such as `403`, `404` or `410` | yes |
| A body that is not JSON, or a redirect loop | yes |
| No answer: DNS, TLS, refused or reset connection, timeout | for 5 minutes |
| Not requested: a private address | for 5 minutes |
| `408`, `429` or `5xx` | for 5 minutes |

The fields of a page share one download, also when it fails. While a host does not answer, a page that links its manifest waits for the timeout once every 5 minutes, once per attempt. Set `gotOpts.timeout` and `gotOpts.retry` to bound that wait.

## License

**metascraper-manifest** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
