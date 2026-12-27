'use strict'

const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024

const MAX_NODES = 150000

const MAX_ATTRIBUTES_PER_NODE = 1000

const MAX_AVERAGE_DEPTH = 100

// V8 keeps a string built one character at a time as a chain of about
// 32 bytes per character until it is searched. The result has to be used,
// or the optimizing compiler removes the search.
const countText = text => Math.max(text.length, text.indexOf('\0'))

const documentSize = $ => {
  const pending = $.root()[0].children.map(node => ({ node, depth: 1 }))
  let nodes = 0
  let characters = 0
  let depths = 0
  while (pending.length > 0) {
    const { node, depth } = pending.pop()
    const { name = '', data = '', attribs = {}, children = [] } = node
    const attributes = Object.entries(attribs)
    if (attributes.length > MAX_ATTRIBUTES_PER_NODE) return Infinity
    nodes += 1 + attributes.length
    depths += depth
    characters += name.length + countText(data)
    for (const [key, value] of attributes) {
      characters += key.length + countText(value)
    }
    for (const child of children) {
      pending.push({ node: child, depth: depth + 1 })
    }
  }
  return (
    nodes / MAX_NODES +
    characters / MAX_DOCUMENT_BYTES +
    depths / (MAX_NODES * MAX_AVERAGE_DEPTH)
  )
}

module.exports = { MAX_DOCUMENT_BYTES, documentSize }
