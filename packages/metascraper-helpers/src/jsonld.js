'use strict'

const {
  get,
  isBoolean,
  isEmpty,
  isNumber,
  isPlainObject,
  isString
} = require('lodash')
const { jsonrepair } = require('jsonrepair')
const { decodeHTML } = require('entities')

const { memoizeOne } = require('./memoize')

const MAX_REPAIRED_CHARACTERS = 100000

const createParseJSON = () => {
  let repairedCharacters = 0
  return text => {
    try {
      return JSON.parse(text)
    } catch {
      repairedCharacters += text.length
      if (repairedCharacters > MAX_REPAIRED_CHARACTERS) return
      try {
        return JSON.parse(jsonrepair(text))
      } catch {}
    }
  }
}

const MAX_COPIED_CHARACTERS = 100000

const INTEGER_KEY = /^\d+$/

const MAX_SEARCH_DEPTH = 1000

const sizeOf = props => {
  try {
    return JSON.stringify(props).length
  } catch {
    return Infinity
  }
}

const isList = item => isString(item) || Array.isArray(item)

// V8 reserves thousands of slots for every copy of an object with a key
// like "1000". Integer keys always come first.
const hasIntegerKey = item =>
  !isList(item) && INTEGER_KEY.test(Object.keys(item ?? {})[0])

const countCopied = (props, graph) =>
  graph.reduce(
    (total, item) => total + (isList(item) ? item.length : 0),
    sizeOf(props) * graph.length
  )

// A non-configurable index stays in dictionary mode and reserves no slots.
const mergeInto = (item, props) => {
  const own = Object.entries(item)
  for (const [key] of own) delete item[key]
  for (const [key, value] of [...Object.entries(props), ...own]) {
    Object.defineProperty(item, key, {
      value,
      enumerable: true,
      writable: true,
      configurable: !INTEGER_KEY.test(key)
    })
  }
  return item
}

const createMergeGraph = () => {
  let copiedCharacters = 0
  return (props, graph) => {
    if (graph.length === 0) return []
    if (![props, ...graph].some(hasIntegerKey)) {
      copiedCharacters += countCopied(props, graph)
      if (copiedCharacters <= MAX_COPIED_CHARACTERS) {
        return graph.map(item => ({ ...props, ...item }))
      }
    }
    const [first, ...rest] = graph
    const head = isPlainObject(first)
      ? [mergeInto(first, props)]
      : [first, props]
    return [...head, ...rest, props]
  }
}

const jsonld = memoizeOne($ => {
  const parseJSON = createParseJSON()
  const mergeGraph = createMergeGraph()
  return $('script[type="application/ld+json"]')
    .toArray()
    .flatMap(element => {
      const json = parseJSON($(element).contents().text())
      const graph = json?.['@graph']
      if (!graph) return json || []
      delete json['@graph']
      return Array.isArray(graph) ? mergeGraph(json, graph) : json
    })
    .filter(Boolean)
}, memoizeOne.EqualityFirstArgument)

function searchSchemaResults (data, props, isExact, depth = 0) {
  if (data === null || data === undefined || depth > MAX_SEARCH_DEPTH) return []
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
        return searchSchemaResults(data[index], props.slice(1), isExact, depth)
      }
      return []
    }
    if (
      props.length === 0 &&
      data.every(item => typeof item === 'string' || typeof item === 'number')
    ) {
      return data.map(String)
    }
    return data.flatMap(item =>
      searchSchemaResults(item, props, isExact, depth + 1)
    )
  }
  if (typeof data === 'object') {
    const [currentProp, ...rest] = props
    if (!currentProp) {
      if (data.name != null && typeof data.name === 'string') return [data.name]
      return []
    }
    if (Object.prototype.hasOwnProperty.call(data, currentProp)) {
      const result = searchSchemaResults(
        data[currentProp],
        rest,
        isExact,
        depth
      )
      if (result.length > 0) return result
    }
    if (!isExact) {
      const nested = []
      for (const key of Object.keys(data)) {
        if (key.startsWith('@')) continue
        nested.push(...searchSchemaResults(data[key], props, false, depth + 1))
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
  const values = new Set()
  const pending = [root]
  while (pending.length > 0) {
    const data = pending.pop()
    if (data === null || typeof data !== 'object') continue
    const value = data[prop]
    for (const item of Array.isArray(value) ? value : [value]) {
      if (isString(item)) values.add(item)
    }
    const children = Object.entries(data)
    for (let index = children.length - 1; index >= 0; index--) {
      const [key, child] = children[index]
      if (key !== '@context') pending.push(child)
    }
  }
  return [...values]
}

const $jsonldValues = prop => $ =>
  valuesOf(jsonld($), prop).map(value => decodeHTML(value))

module.exports = { $jsonld, $jsonldValues, jsonld }
