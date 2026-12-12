'use strict'

const createMetascraperCore = require('metascraper')

const DEFAULT_PLUGINS = [
  'metascraper-author',
  'metascraper-date',
  'metascraper-description',
  'metascraper-audio',
  'metascraper-video',
  'metascraper-image',
  'metascraper-lang',
  'metascraper-logo',
  'metascraper-logo-favicon',
  'metascraper-manifest',
  'metascraper-publisher',
  'metascraper-title',
  'metascraper-url',
  'metascraper-readability'
]

const withoutPlugins = (...omitted) => {
  const unknown = omitted.filter(name => !DEFAULT_PLUGINS.includes(name))
  if (unknown.length > 0) {
    throw new Error(`Not a default plugin: ${unknown.join(', ')}`)
  }
  return DEFAULT_PLUGINS.filter(name => !omitted.includes(name))
}

const loadPlugins = (names = DEFAULT_PLUGINS) =>
  names.map(name => require(name)())

const createMetascraper = names => createMetascraperCore(loadPlugins(names))

module.exports = {
  DEFAULT_PLUGINS,
  createMetascraper,
  loadPlugins,
  withoutPlugins
}
