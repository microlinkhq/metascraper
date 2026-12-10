'use strict'

const { get, isBoolean, isEmpty, isNumber, isString } = require('lodash')
const { jsonrepair } = require('jsonrepair')
const { decodeHTML } = require('entities')

const { memoizeOne } = require('./memoize')

const parseJSON = text => {
  try {
    return JSON.parse(text)
  } catch {
    try {
      return JSON.parse(jsonrepair(text))
    } catch {
      return undefined
    }
  }
}

const jsonld = memoizeOne(
  $ =>
    $('script[type="application/ld+json"]')
      .map((_, element) => {
        const el = $(element)
        const text = $(el).contents().text()
        const json = parseJSON(text)
        if (!json) return false
        const { '@graph': graph, ...props } = json
        return Array.isArray(graph)
          ? graph.map(item => ({ ...props, ...item }))
          : graph
            ? props
            : json
      })
      .get()
      .filter(Boolean),
  memoizeOne.EqualityFirstArgument
)

function searchSchemaResults (data, props, isExact) {
  if (data === null || data === undefined) return []
  if (
    typeof data === 'string' ||
    typeof data === 'number' ||
    typeof data === 'boolean'
  ) {
    return props.length === 0 ? [data] : []
  }
  if (Array.isArray(data)) {
    const current = props[0]
    if (current && /^\[\d+\]$/.test(current)) {
      const index = parseInt(current.slice(1, -1), 10)
      if (data[index] !== undefined) {
        return searchSchemaResults(data[index], props.slice(1), isExact)
      }
      return []
    }
    if (
      props.length === 0 &&
      data.every(item => typeof item === 'string' || typeof item === 'number')
    ) {
      return data.map(String)
    }
    return data.flatMap(item => searchSchemaResults(item, props, isExact))
  }
  if (typeof data === 'object') {
    const [currentProp, ...rest] = props
    if (!currentProp) {
      if (data.name != null && typeof data.name === 'string') return [data.name]
      return []
    }
    if (Object.prototype.hasOwnProperty.call(data, currentProp)) {
      const result = searchSchemaResults(data[currentProp], rest, isExact)
      if (result.length > 0) return result
    }
    if (!isExact) {
      const nested = []
      for (const key of Object.keys(data)) {
        if (key.startsWith('@')) continue
        nested.push(...searchSchemaResults(data[key], props, false))
      }
      return nested
    }
    return []
  }
  return []
}

const $jsonld = propName => $ => {
  const collection = jsonld($)
  const props = propName.split('.')
  let value
  let fallback

  for (const item of collection) {
    value = get(item, propName)
    if (!isEmpty(value) || isNumber(value) || isBoolean(value)) break
    if (value != null) continue
    if (fallback !== undefined) continue
    const exactResults = searchSchemaResults(item, props, true)
    if (exactResults.length > 0) {
      const filtered = exactResults.filter(v => v != null)
      fallback = filtered.length > 1 ? filtered.join(' and ') : filtered[0]
    } else {
      const fuzzyResults = searchSchemaResults(item, props, false)
      if (fuzzyResults.length > 0) {
        fallback = fuzzyResults.find(v => v != null)
      }
    }
  }

  if (value == null && !isNumber(value) && !isBoolean(value)) {
    value = fallback
  }

  return isString(value) ? decodeHTML(value) : value
}

const valuesOf = (root, prop) => {
  const values = []
  const pending = [root]
  while (pending.length > 0) {
    const data = pending.pop()
    if (data === null || typeof data !== 'object') continue
    for (const value of [data[prop]].flat()) {
      if (isString(value)) values.push(value)
    }
    const children = Object.entries(data)
    for (let index = children.length - 1; index >= 0; index--) {
      const [key, child] = children[index]
      if (key !== '@context') pending.push(child)
    }
  }
  return values
}

const $jsonldValues = prop => $ =>
  valuesOf(jsonld($), prop).map(value => decodeHTML(value))

module.exports = { $jsonld, $jsonldValues, jsonld }
