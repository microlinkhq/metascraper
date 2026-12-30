<div align="center">
  <br>
  <img style="width: 500px; margin:3rem 0 1.5rem;" src="https://metascraper.js.org/static/logo-banner.png" alt="metascraper">
  <br>
  <br>
  <p align="center"><strong>metascraper-logo-favicon</strong>: Metascraper logo favicon fallback.</p>
  <p align="center">See our <a href="https://metascraper.js.org" target='_blank' rel='noopener noreferrer'>website</a> for more information.</p>
  <br>
</div>

## Install

```bash
$ npm install metascraper-logo-favicon --save
```

## API

### metascraper-logo-favicon([options])

#### options

##### favicon

Type: `boolean`<br>
Default: `true`

It tries to resolve `favicon.ico` of the url.

##### google

Type: `boolean`<br>
Default: `true`

It enables logo resolution using Google API.

##### gotOpts

Type: `object`

Any option provided here will be passed to [reachable-url](https://github.com/Kikobeats/reachable-url), which forwards it to [got 16](https://github.com/sindresorhus/got#documentation). got refuses an option it does not know, and the URL then counts as a failed download.

A URL on a private, loopback or link-local address, or one that redirects there, is not requested, so a scraped page cannot reach your internal network. To decide yourself which addresses are allowed, pass a `dnsLookup`, a `createConnection`, or both an `agent.http` and an `agent.https`; any of them replaces this check. With only one of the two agents, an address written in the URL is still refused on both protocols, and so is a name the agent resolves with the lookup it is given. An agent that resolves names itself, such as a proxy agent, or that reuses a socket skips that lookup, so do not share it with requests to your internal services. The same applies to a `cache`: got answers from it without connecting.

The check needs its own `agent`, so these requests use HTTP/1.1 even with `http2: true`, `NODE_USE_ENV_PROXY` is not read, and `dnsCache: true` does not cache. Behind a proxy, pass its `agent`: the proxy then resolves the names, so it has to refuse the private ones. `enableUnixSockets: true` has no effect. To cache DNS answers, pass a [cacheable-lookup](https://github.com/szmarczak/cacheable-lookup) instance as `dnsCache`.

##### keyvOpts

Type: `object`

Any option provided here will passed to [@keyvhq/memoize#options](https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions).

The icon found for a URL at `/favicon.ico`, `/favicon.png` or Google is cached, and so is its absence. A failed download is cached for 5 minutes at most, or for the `ttl` of the cache when that is shorter, so the icon is looked up again soon without asking a broken host on every call:

| `/favicon.ico`, `/favicon.png` and Google | Cached |
| ------ | ------ |
| One of them has an icon, even if a previous one failed | the icon |
| None has an icon: each one answered a status not listed below, such as `403`, `404` or `410`, or something other than an icon | the absence |
| None has an icon, and one gave no answer: DNS, TLS, refused or reset connection, timeout | the absence, for 5 minutes |
| None has an icon, and one was not requested: a private address | the absence, for 5 minutes |
| None has an icon, and one answered `408`, `429` or `5xx` | the absence, for 5 minutes |

While a host does not answer, a page that needs its favicon waits, once every 5 minutes, for the timeout of `/favicon.ico` and then for the one of `/favicon.png`, and a subdomain page waits for the ones of its root domain as well. Set `gotOpts.timeout` and `gotOpts.retry` to bound that wait.

The icons declared on the markup are checked on every page and never cached.

##### pickFn

Type: `function`

It picks the logo URL from the favicons detected on the markup. It receives the detected sizes and `{ resolveFaviconUrl, gotOpts, pickBiggerSize }`, and returns the URL, or a promise of it.

```js
const pickFn = (sizes, { pickBiggerSize, ...opts }) => {
  const appleTouchIcon = sizes.find(item => item.rel?.includes('apple'))
  return appleTouchIcon ? appleTouchIcon.url : pickBiggerSize(sizes, opts)
}

const metascraper = require('metascraper')([
  require('metascraper-logo-favicon')({
    pickFn
  })
])
```

If you don't specific it, the favicon with the bigger size will be picked.

##### resolveFaviconUrl

Type: `function`

It decides whether a favicon URL is valid. It receives the favicon URL, the content types its extension allows (a frozen array, or `undefined` when the extension has none to check), and `gotOpts`. It returns the response when the URL is a valid favicon, or `undefined`.

The URL comes from the page, and a function of your own that requests it, like the next one, has no private address check. Call `resolveFaviconUrlOrThrow`, as further below, to keep it.

Returning `undefined` is cached as an absence, so throw when the URL could not be checked. The next candidate is tried, and if none has an icon, they are tried again 5 minutes later:

```js
const resolveFaviconUrl = async (faviconUrl, contentTypes) => {
  const response = await fetch(faviconUrl)
  const isFailure = [408, 429].includes(response.status) || response.status >= 500
  if (isFailure) throw new Error('try again later')
  const contentType = response.headers.get('content-type') ?? ''
  const isIcon = contentTypes?.some(type => contentType.includes(type)) ?? true
  return response.ok && isIcon ? response : undefined
}
```

To add a check of your own to the default, call `resolveFaviconUrlOrThrow`, which throws when the download failed:

```js
const { resolveFaviconUrlOrThrow } = require('metascraper-logo-favicon')

const resolveFaviconUrl = async (...args) => {
  const response = await resolveFaviconUrlOrThrow(...args)
  return response?.url.includes('placeholder') ? undefined : response
}
```

The exported `resolveFaviconUrl` returns `undefined` for a failed download too, so an absence is cached when your function calls that one.

##### rootFavicon

Type: `boolean`|`regexp`<br>
Default: `true`

It tries to resolve `favicon.ico` of the url when the URL is a subdomain.

## License

**metascraper-logo-favicon** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/metascraper/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/metascraper/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
