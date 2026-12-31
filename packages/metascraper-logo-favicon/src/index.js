'use strict'

const { isEmpty, first, maxBy, toNumber, orderBy } = require('lodash')
const reachableUrl = require('reachable-url')
const memoize = require('@keyvhq/memoize')

const {
  $withinMeta,
  logo,
  parseUrl,
  normalizeUrl,
  publicGotOptions,
  toRule,
  extension
} = require('@metascraper/helpers')

const ALLOWED_EXTENSION_CONTENT_TYPES = [
  ['ico', Object.freeze(['image/vnd.microsoft.icon', 'image/x-icon'])],
  ['png', Object.freeze(['image/png'])]
]

const CONTENT_TYPES_BY_EXTENSION = new Map(ALLOWED_EXTENSION_CONTENT_TYPES)

const SIZE_REGEX_BY_X = /\d+x\d+/

const SIZE_ENTRY_REGEX = /(?<![^\s,])(\d+)\s*[x×]\s*(\d+)(?![^\s,])/gi

const RETRYABLE_CLIENT_ERRORS = new Set([408, 429])

const FAILED_DOWNLOAD = false

const FAILED_DOWNLOAD_TTL = 5 * 60 * 1000

const toLogo = toRule(logo)

class FailedDownloadError extends Error {}

const ignoreFailedDownload = error => {
  if (!(error instanceof FailedDownloadError)) throw error
}

// reachable-url answers a 404 of its own when nothing answered, and only a
// response got received carries `isFromCache`.
const isFailedDownload = ({ isFromCache, statusCode }) =>
  isFromCache === undefined ||
  statusCode >= 500 ||
  RETRYABLE_CLIENT_ERRORS.has(statusCode)

const download = async (url, opts) => {
  const response = await reachableUrl(url, opts)
  if (isFailedDownload(response)) throw new FailedDownloadError()
  return response
}

const isValidContenType = (contentType, contentTypes) =>
  contentType && contentTypes.some(ct => contentType.includes(ct))

const toSize = (input, url) => {
  if (isEmpty(input)) return

  const { height, width } = maxBy(
    Array.from(input.matchAll(SIZE_ENTRY_REGEX), ([, width, height]) => ({
      height: toNumber(height),
      width: toNumber(width)
    })),
    'width'
  ) ?? { height: 0, width: 0 }

  return {
    height,
    width,
    square: width === height,
    priority: toSize.priority({ url, width: width || 1 })
  }
}

toSize.fallback = url => ({
  width: 0,
  height: 0,
  square: true,
  priority: toSize.priority({ url, width: 1 })
})

toSize.priority = ({ url, width }) => {
  // lets consider apple icon is beauty
  if (url.includes('apple')) return 5 * width
  if (url.includes('android')) return 5 * width
  if (url.endsWith('png')) return 5 * width
  if (url.endsWith('jpg') || url.endsWith('jpeg')) return 4 * width
  if (url.endsWith('svg')) return 3 * width
  if (url.endsWith('ico')) return 2 * width
  return 1 * width
}

const getSize = (url, sizes) =>
  toSize(sizes, url) ||
  toSize(first(url.match(SIZE_REGEX_BY_X)), url) ||
  toSize.fallback(url)

const getDomNodeSizes = (domNodes, attr, url) =>
  domNodes.reduce((acc, domNode) => {
    const relativeUrl = domNode.attribs[attr]
    if (!relativeUrl || relativeUrl === url || relativeUrl.startsWith('#')) {
      return acc
    }

    const normalizedUrl = normalizeUrl(url, relativeUrl)
    if (!normalizedUrl) return acc

    acc.push({
      ...domNode.attribs,
      url: normalizedUrl,
      size: getSize(normalizedUrl, domNode.attribs.sizes)
    })

    return acc
  }, [])

const getSizes = ($, collection, url) =>
  collection.reduce((acc, { select, attr }) => {
    const domNodes = select($).get()
    const domNodeSizes = getDomNodeSizes(domNodes, attr, url)

    for (const size of domNodeSizes) acc.push(size)

    return acc
  }, [])

const sizeSelectors = [
  { select: $ => $('link[rel*="icon" i]'), attr: 'href' }, // apple-icon, // fluid-icon
  // TileImage / *logo — not TileColor, navbutton-color, or browserconfig.
  {
    select: $ =>
      $withinMeta(
        $,
        'meta[name="msapplication-TileImage" i], meta[name*="msapplication-" i][name*="logo" i]'
      ),
    attr: 'content'
  }
]

const firstReachable = async (domNodeSizes, resolveFaviconUrl, gotOpts) => {
  const resolve = rejectOnFailedDownload(resolveFaviconUrl)
  for (const { url } of domNodeSizes) {
    const contentTypes = CONTENT_TYPES_BY_EXTENSION.get(extension(url))
    const response = await resolve(url, contentTypes, gotOpts).catch(
      ignoreFailedDownload
    )
    if (response !== undefined) return response.url
  }
}

const pickBiggerSize = async (
  sizes,
  { resolveFaviconUrl = defaultResolveFaviconUrl, gotOpts } = {}
) => {
  const sorted = sizes.reduce(
    (acc, item) => {
      acc[item.size.square ? 'square' : 'nonSquare'].push(item)
      return acc
    },
    { square: [], nonSquare: [] }
  )

  return (
    (await firstReachable(
      pickBiggerSize.sortBySize(sorted.square),
      resolveFaviconUrl,
      gotOpts
    )) ||
    (await firstReachable(
      pickBiggerSize.sortBySize(sorted.nonSquare),
      resolveFaviconUrl,
      gotOpts
    ))
  )
}

pickBiggerSize.sortBySize = collection =>
  orderBy(collection, ['size.priority'], ['desc'])

const resolveOrReject = async (faviconUrl, contentTypes, gotOpts) => {
  // One byte is what the check below reads, and it is the byte the range
  // request already asks for, so nothing else has to be downloaded.
  const response = await download(faviconUrl, {
    maxBody: 1,
    ...publicGotOptions(gotOpts)
  })
  if (!reachableUrl.isReachable(response)) return undefined

  const contentType = response.headers['content-type']
    ?.split(';')[0]
    .toLowerCase()

  if (contentTypes && !isValidContenType(contentType, contentTypes)) {
    return undefined
  }

  // reachable-url leaves the body out when the transfer stopped before the byte.
  if (!response.body) throw new FailedDownloadError()

  // 60 is the ASCII code for '<', so the route answered with markup rather than
  // the image its content type claimed.
  if (contentTypes && response.body[0] === 60) return undefined

  return response
}

const defaultResolveFaviconUrl = (...args) =>
  resolveOrReject(...args).catch(ignoreFailedDownload)

const rejectOnFailedDownload = (
  resolveFaviconUrl = defaultResolveFaviconUrl
) => {
  if (resolveFaviconUrl === defaultResolveFaviconUrl) return resolveOrReject
  return async (...args) => {
    try {
      return await resolveFaviconUrl(...args)
    } catch (cause) {
      throw new FailedDownloadError('resolveFaviconUrl failed', { cause })
    }
  }
}

const createFavicon = (
  [ext, contentTypes],
  resolveFaviconUrl = defaultResolveFaviconUrl
) => {
  return async (url, { gotOpts } = {}) => {
    const faviconUrl = logo(`/favicon.${ext}`, { url })
    return faviconUrl
      ? resolveFaviconUrl(faviconUrl, contentTypes, gotOpts).then(
        response => response?.url
      )
      : undefined
  }
}

const googleOrReject = async (url, { gotOpts } = {}) => {
  const response = await download(google.url(url), gotOpts)
  return reachableUrl.isReachable(response) ? response.url : undefined
}

const google = (...args) => googleOrReject(...args).catch(ignoreFailedDownload)

google.url = (url, size = 128) =>
  `https://www.google.com/s2/favicons?domain_url=${url}&sz=${size}`

const createGetLogo = ({
  gotOpts,
  keyvOpts,
  resolveFaviconUrl,
  withFavicon,
  withGoogle
}) => {
  const providers = []

  if (withFavicon) {
    for (const extensionAndTypes of ALLOWED_EXTENSION_CONTENT_TYPES) {
      providers.push(
        createFavicon(
          extensionAndTypes,
          rejectOnFailedDownload(resolveFaviconUrl)
        )
      )
    }
  }

  if (withGoogle) providers.push(googleOrReject)

  const getLogo = async url => {
    let notFound
    for (const provider of providers) {
      try {
        const logoUrl = await provider(url, { gotOpts })
        if (logoUrl) return logoUrl
      } catch (error) {
        ignoreFailedDownload(error)
        notFound = FAILED_DOWNLOAD
      }
    }
    return notFound
  }

  const fn = memoize(getLogo, keyvOpts, {
    value: value => (value === undefined ? null : value),
    ttl: value =>
      value === FAILED_DOWNLOAD
        ? Math.min(FAILED_DOWNLOAD_TTL, keyvOpts?.ttl || Infinity)
        : undefined
  })

  return (...args) => fn(...args).then(value => value || undefined)
}

const toRootUrl = url => {
  const urlObj = new URL(url)
  urlObj.hostname = parseUrl(url).domain
  return normalizeUrl(urlObj)
}

const createRootFavicon = ({ getLogo, withRootFavicon = true } = {}) => {
  if (withRootFavicon === false) return undefined
  return ({ url }) => {
    if (
      withRootFavicon instanceof RegExp &&
      withRootFavicon.test(parseUrl(url).domain)
    ) {
      return undefined
    }

    return getLogo(toRootUrl(url))
  }
}

module.exports = ({
  favicon: withFavicon = true,
  google: withGoogle = true,
  gotOpts,
  keyvOpts,
  pickFn = pickBiggerSize,
  resolveFaviconUrl = defaultResolveFaviconUrl,
  rootFavicon: withRootFavicon = true
} = {}) => {
  const getLogo = createGetLogo({
    gotOpts,
    keyvOpts,
    resolveFaviconUrl,
    withFavicon,
    withGoogle
  })
  const rootFavicon = createRootFavicon({ getLogo, withRootFavicon })
  const subdomainFavicon =
    rootFavicon &&
    (({ url }) =>
      toRootUrl(url) === normalizeUrl(url) ? undefined : rootFavicon({ url }))
  const rules = {
    logo: [
      toLogo(async ($, url) => {
        const sizes = getSizes($, sizeSelectors, url)
        return await pickFn(sizes, {
          resolveFaviconUrl,
          gotOpts,
          pickBiggerSize
        })
      }),
      ({ url }) => getLogo(normalizeUrl(url)),
      subdomainFavicon
    ].filter(Boolean)
  }

  rules.pkgName = 'metascraper-logo-favicon'

  return rules
}

module.exports.google = google
module.exports.createFavicon = createFavicon
module.exports.createRootFavicon = createRootFavicon
module.exports.createGetLogo = createGetLogo
module.exports.pickBiggerSize = pickBiggerSize
module.exports.resolveFaviconUrl = defaultResolveFaviconUrl
module.exports.resolveFaviconUrlOrThrow = resolveOrReject
