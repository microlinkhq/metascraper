'use strict'

const createMetascraperCore = require('../../..')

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

const withoutPlugins = (...omitted) =>
  DEFAULT_PLUGINS.filter(name => !omitted.includes(name))

const loadPlugins = (names = DEFAULT_PLUGINS) =>
  names.map(name => require(name)())

const createMetascraper = names => createMetascraperCore(loadPlugins(names))

module.exports = {
  DEFAULT_PLUGINS,
  createMetascraper,
  loadPlugins,
  withoutPlugins
}
