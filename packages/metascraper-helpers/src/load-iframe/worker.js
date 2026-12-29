'use strict'

const { workerData, parentPort } = require('node:worker_threads')
const { JSDOM, VirtualConsole } = require('jsdom')
const cheerio = require('cheerio')
const { legacyHookDecode } = require('@exodus/bytes/encoding.js')
const sniffEncoding = require('html-encoding-sniffer')

const { MAX_DOCUMENT_BYTES, documentSize } = require('./document-size')
const publicFetch = require('./public-fetch')

const MAX_SERIALIZATIONS = 4

const CHARSET = /;\s*charset\s*=\s*"?([^\s";]+)/i

const XML_TYPE = /^\s*[^\s;]+[/+]xml\s*(?:;|$)/i

const parse = (html, options) =>
  new JSDOM(html, { ...options, virtualConsole: new VirtualConsole() }).window

const decode = (bytes, { contentType, xml }) =>
  legacyHookDecode(
    bytes,
    sniffEncoding(bytes, {
      xml,
      transportLayerEncodingLabel: CHARSET.exec(contentType)?.[1],
      defaultEncoding: 'UTF-8'
    })
  )

const readBytes = async body => {
  const bytes = Buffer.allocUnsafeSlow(MAX_DOCUMENT_BYTES)
  let size = 0
  for await (const chunk of body) {
    if (size + chunk.length > MAX_DOCUMENT_BYTES) return
    bytes.set(chunk, size)
    size += chunk.length
  }
  return bytes.subarray(0, size)
}

const parseXml = xml =>
  parse(xml, { contentType: 'application/xml' }).document.documentElement
    .outerHTML

const keepLeadingNewlines = $ =>
  $('pre, listing, textarea').each((_, { firstChild }) => {
    if (firstChild?.type === 'text' && firstChild.data.startsWith('\n')) {
      firstChild.data = `\n${firstChild.data}`
    }
  })

const serialize = (html, options) => {
  const $ = cheerio.load(html, options)
  if (documentSize($) > 1) return
  keepLeadingNewlines($)
  const serialized = $.html('html')
  if (serialized.length <= MAX_DOCUMENT_BYTES) return serialized
}

const toStableHtml = text => {
  let html = serialize(text, { scriptingEnabled: false })
  for (let i = 0; html && i < MAX_SERIALIZATIONS; i++) {
    const next = serialize(html)
    if (next === html) return html
    html = next
  }
}

const fetchHtml = async (url, { referrer, userAgent, signal }) => {
  const response = await publicFetch(url, {
    signal,
    referrer,
    referrerPolicy: 'unsafe-url',
    headers: { 'accept-language': 'en', 'user-agent': userAgent }
  })
  const bytes = response.ok && response.body && (await readBytes(response.body))
  if (!bytes) return
  const contentType = response.headers.get('content-type') ?? ''
  const xml = XML_TYPE.test(contentType)
  const text = decode(bytes, { contentType, xml })
  return toStableHtml(xml ? parseXml(text) : text)
}

const toTimerDelay = timeout => Math.trunc(Math.max(timeout, 0)) || 0

async function main ({ url, html, timeout }) {
  const { document, navigator } = parse(html, { url })
  const iframe = document.querySelector('iframe')
  if (!iframe?.getAttribute('src')) return

  parentPort.postMessage({ timerStarted: true })
  return fetchHtml(iframe.src, {
    referrer: document.URL,
    userAgent: navigator.userAgent,
    signal: AbortSignal.timeout(toTimerDelay(timeout))
  })
}

main(workerData)
  .then(html => parentPort.postMessage({ html }))
  .catch(() => parentPort.postMessage({}))
