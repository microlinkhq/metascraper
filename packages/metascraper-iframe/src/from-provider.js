'use strict'

const { memoizeOne, publicGotOptions } = require('@metascraper/helpers')
const pReflect = require('p-reflect').default
const oEmbed = require('oembed-spec')
const { get } = require('lodash')

const findProvider = memoizeOne(url => oEmbed.findProvider(url))

const { fetchProvider } = oEmbed

const fromProvider =
  ({ gotOpts }) =>
    async ({ url, iframe }) => {
      const provider = findProvider(url)
      const { value } = await pReflect(
        fetchProvider(provider, url, iframe, publicGotOptions(gotOpts))
      )
      return get(value, 'html')
    }

fromProvider.test = url => findProvider(url) !== undefined

module.exports = fromProvider
