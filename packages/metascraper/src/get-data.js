'use strict'

const debug = require('debug-logfmt')('metascraper:get-data')
const { findRule, has } = require('@metascraper/helpers')

const PRINTABLE_TYPES = new Set(['string', 'number', 'boolean', 'bigint'])

const formatValue = value =>
  value === null || PRINTABLE_TYPES.has(typeof value) ? value : typeof value

const getData = async ({ rules, ...props }) => {
  const entries = []

  await Promise.all(
    rules.map(async ([propName, innerRules]) => {
      const duration = debug.duration()
      const value = await findRule(innerRules, props, propName)
      const normalizedValue = has(value) ? value : null
      duration(
        `${propName}=${formatValue(normalizedValue)} rules=${innerRules.length}`
      )
      entries.push([propName, normalizedValue])
    })
  )

  return Object.fromEntries(entries)
}

module.exports = getData
