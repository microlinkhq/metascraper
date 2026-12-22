'use strict'

const { isEmpty, first, maxBy, toNumber, orderBy } = require('lodash')
const reachableUrl = require('reachable-url')
const memoize = require('@keyvhq/memoize')

const {
  logo,
  parseUrl,
  normalizeUrl,
  toRule,
  extension
} = require('@metascraper/helpers')

const ALLOWED_EXTENSION_CONTENT_TYPES = [
  ['ico', Object.freeze(['image/vnd.microsoft.icon', 'image/x-icon'])],
  ['png', Object.freeze(['image/png'])]
]

const CONTENT_TYPES_BY_EXTENSION = new Map(ALLOWED_EXTENSION_CONTENT_TYPES)

const SIZE_REGEX_BY_X = /\d+x\d+/

const toLogo = toRule(logo)

const isValidContenType = (contentType, contentTypes) =>
  contentType && contentTypes.some(ct => contentType.includes(ct))

const toSize = (input, url) => {
  if (isEmpty(input)) return

  // `sizes` is a space separated list, so an icon is as big as its biggest size
  const { height, width } = maxBy(
    input
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/ ?[x×] ?/g, 'x')
      .split(' ')
      .map(size => {
        const [verticalSize, horizontalSize] = size.split('x')
        return {
          height: toNumber(verticalSize) || 0,
          width: toNumber(horizontalSize) || 0
        }
      }),
    'width'
  )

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
  collection.reduce((acc, { tag, attr }) => {
    const domNodes = $(tag).get()
    const domNodeSizes = getDomNodeSizes(domNodes, attr, url)

    for (const size of domNodeSizes) acc.push(size)

    return acc
  }, [])

const sizeSelectors = [
  { tag: 'link[rel*="icon" i]', attr: 'href' }, // apple-icon, // fluid-icon
  // TileImage / *logo — not TileColor, navbutton-color, or browserconfig.
  {
    tag: 'meta[name="msapplication-TileImage" i], meta[name*="msapplication-" i][name*="logo" i]',
    attr: 'content'
  }
]

const firstReachable = async (domNodeSizes, resolveFaviconUrl, gotOpts) => {
  for (const { url } of domNodeSizes) {
    const contentTypes = CONTENT_TYPES_BY_EXTENSION.get(extension(url))
    const response = await resolveFaviconUrl(url, contentTypes, gotOpts)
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

const defaultResolveFaviconUrl = async (faviconUrl, contentTypes, gotOpts) => {
  // One byte is what the check below reads, and it is the byte the range
  // request already asks for, so nothing else has to be downloaded.
  const response = await reachableUrl(faviconUrl, { maxBody: 1, ...gotOpts })
  if (!reachableUrl.isReachable(response)) return undefined

  const contentType = response.headers['content-type']
    ?.split(';')[0]
    .toLowerCase()

  if (contentTypes && !isValidContenType(contentType, contentTypes)) {
    return undefined
  }

  // An absent body is a server that announced an image and sent none of it, and
  // 60 is the ASCII code for '<', so the route answered with markup rather than
  // the image its content type claimed.
  if (contentTypes && (!response.body || response.body[0] === 60)) {
    return undefined
  }

  return response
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

const google = async (url, { gotOpts } = {}) => {
  const response = await reachableUrl(google.url(url), gotOpts)
  return reachableUrl.isReachable(response) ? response.url : undefined
}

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
      providers.push(createFavicon(extensionAndTypes, resolveFaviconUrl))
    }
  }

  if (withGoogle) providers.push(google)

  const getLogo = async url => {
    for (const provider of providers) {
      const logoUrl = await provider(url, { gotOpts })
      if (logoUrl) return logoUrl
    }
  }

  const fn = memoize(getLogo, keyvOpts, {
    value: value => (value === undefined ? null : value)
  })

  return (...args) =>
    fn(...args).then(value => (value === null ? undefined : value))
}

const createRootFavicon = ({ getLogo, withRootFavicon = true } = {}) => {
  if (withRootFavicon === false) return undefined
  return ({ url }) => {
    const urlObj = new URL(url)
    const domain = parseUrl(url).domain

    if (withRootFavicon instanceof RegExp && withRootFavicon.test(domain)) {
      return undefined
    }

    urlObj.hostname = domain
    return getLogo(normalizeUrl(urlObj))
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
      rootFavicon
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
