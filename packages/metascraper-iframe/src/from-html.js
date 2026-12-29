'use strict'

const {
  normalizeUrl,
  memoizeOne,
  publicGotOptions
} = require('@metascraper/helpers')
const { forEach, get } = require('lodash')
const pReflect = require('p-reflect').default
const got = require('got').default

const OEMBED_LINK_TYPES = ['application/json+oembed', 'text/xml+oembed']

const resolveOembedHref = (url, $) => {
  for (const type of OEMBED_LINK_TYPES) {
    for (const link of $(`link[type="${type}"]`).toArray()) {
      const href = $(link).attr('href')
      const resolvedHref = href && normalizeUrl(url, href)
      if (resolvedHref) return resolvedHref
    }
  }
}

const getOembedUrl = memoizeOne(
  (url, $, iframe) => {
    const resolvedOembedUrl = resolveOembedHref(url, $)
    if (!resolvedOembedUrl) return

    const oembedUrlObj = new URL(resolvedOembedUrl)

    forEach(iframe, (value, key) =>
      oembedUrlObj.searchParams.append(key.toLowerCase(), value)
    )

    return oembedUrlObj.toString()
  },
  (newArgs, oldArgs) =>
    JSON.stringify(oldArgs[2]) === JSON.stringify(newArgs[2]) &&
    memoizeOne.EqualityUrlAndHtmlDom(newArgs, oldArgs)
)

const fromHTML =
  ({ gotOpts }) =>
    async ({ htmlDom, url, iframe }) => {
      const oembedUrl = getOembedUrl(url, htmlDom, iframe)
      if (!oembedUrl) return
      const { value } = await pReflect(
        got(oembedUrl, publicGotOptions(gotOpts)).json()
      )
      return get(value, 'html')
    }

fromHTML.test = (url, $) => getOembedUrl(url, $) !== undefined

module.exports = fromHTML
module.exports.getOembedUrl = getOembedUrl
