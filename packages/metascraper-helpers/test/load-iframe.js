'use strict'

const cheerio = require('cheerio')
const { spawn } = require('child_process')
const { once } = require('events')
const fs = require('fs')
const http = require('http')
const net = require('net')
const os = require('os')
const path = require('path')
const { gzipSync } = require('zlib')
const { monitorEventLoopDelay } = require('perf_hooks')
const test = require('ava').default

const { loadIframe } = require('..')

test('timeout support', async t => {
  const url =
    'https://accounts.google.com/gsi/iframe/select?client_id=1005640118348-amh5tgkq641oru4fbhr3psm3gt2tcc94.apps.googleusercontent.com&ux_mode=popup&ui_mode=card&as=GAUOzT7W7w8RiyH1fhs9TQ&channel_id=c8d85ad52a58747f6547a90cd4bb19047262e93029f574d126cf2095a7a80f9b&origin=https%3A%2F%2Fwww.nytimes.com'
  const $ = cheerio.load(`<iframe src="${url}"></iframe>`)

  const $iframe = await loadIframe(url, $)
  t.is($iframe.html(), '<html><head></head><body></body></html>')
})

test('wait `load` event', async t => {
  const url =
    'https://wbez-rss.streamguys1.com/player/player21011316001810372.html'
  const $ = cheerio.load(`<iframe src="${url}"></iframe>`)

  const $iframe = await loadIframe(url, $)
  t.true($iframe.html().includes('twitter:player'))
})

test('markup is correct', async t => {
  const url =
    'https://saas.transistor.fm/episodes/paul-jarvis-gaining-freedom-by-building-an-indie-business'
  const src = 'https://share.transistor.fm/e/e83b42d0'
  const $ = await loadIframe(
    url,
    cheerio.load(`<iframe src="${src}"></iframe>`)
  )
  const html = $.html()
  t.true(html.includes('<html'), 'should contain html element')
  t.true(html.includes('<audio'), 'should contain audio element')
  t.true(html.includes('transistor.fm'), 'should reference transistor.fm')
  t.true(html.includes('Paul Jarvis'), 'should contain episode title')
})

const LOAD_TIMEOUT_MS = 20000

const serve = async (t, routes, requested = []) => {
  const server = http.createServer((req, res) => {
    requested.push(req.url)
    t.context.headers = req.headers
    const {
      type = 'text/html',
      encoding,
      body,
      delay = 0,
      status = 200
    } = routes[req.url]
    res.statusCode = status
    if (type !== null) res.setHeader('content-type', type)
    if (encoding) res.setHeader('content-encoding', encoding)
    setTimeout(() => res.end(body), delay)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => {
    server.close()
    server.closeAllConnections()
  })
  return `http://127.0.0.1:${server.address().port}`
}

const PRELOAD_PATH = path.resolve(__dirname, 'helpers/worker-preload.js')
const ALLOW_LOOPBACK_PATH = path.resolve(__dirname, 'helpers/allow-loopback.js')

const CHILD_SCRIPT = `
  const cheerio = require('cheerio')
  const { loadIframe } = require('./src')
  const { src, timeout } = JSON.parse(process.env.LOAD_IFRAME)
  const $ = cheerio.load('<iframe></iframe>')
  $('iframe').attr('src', src)
  loadIframe('https://example.com', $, { timeout }).then($iframe =>
    process.stdout.write($iframe('p').text() + '|resolved')
  )
`

const loadInChild = async ({
  src,
  timeout,
  behavior = '',
  budget,
  watchedFile = '',
  nodeOptions = []
}) => {
  const child = spawn(
    process.execPath,
    [
      ...nodeOptions,
      '--require',
      PRELOAD_PATH,
      '--require',
      ALLOW_LOOPBACK_PATH,
      '-e',
      CHILD_SCRIPT
    ],
    {
      cwd: path.resolve(__dirname, '..'),
      stdio: ['ignore', 'pipe', 'inherit'],
      env: {
        ...process.env,
        WORKER_BEHAVIOR: behavior,
        WATCHED_FILE: watchedFile,
        LOAD_IFRAME: JSON.stringify({ src, timeout })
      }
    }
  )
  let stdout = ''
  child.stdout.on('data', chunk => {
    stdout += String(chunk)
  })
  const timeoutId = setTimeout(() => child.kill('SIGKILL'), budget)
  const [code] = await once(child, 'close')
  clearTimeout(timeoutId)
  return { code, stdout }
}

test.serial('the worker does not keep the process alive', async t => {
  const result = await loadInChild({
    src: 'data:text/html,<p>ok</p>',
    timeout: 60000,
    behavior: 'never exits',
    budget: 15000
  })
  t.deepEqual(result, { code: 0, stdout: 'ok|resolved' })
})

test.serial('the deadline does not keep the process alive', async t => {
  const result = await loadInChild({
    src: 'data:text/html,<p>ok</p>',
    timeout: 60000,
    budget: 15000
  })
  t.deepEqual(result, { code: 0, stdout: 'ok|resolved' })
})

test.serial('resolves empty when the worker never yields', async t => {
  const result = await loadInChild({
    src: 'data:text/html,<p>ok</p>',
    timeout: 500,
    behavior: 'never yields',
    budget: 15000
  })
  t.deepEqual(result, { code: 0, stdout: '|resolved' })
})

test.serial('a slow start does not eat into the iframe timeout', async t => {
  const origin = await serve(t, { '/': { body: '<p>slow</p>', delay: 8000 } })
  const result = await loadInChild({
    src: `${origin}/`,
    timeout: 10000,
    behavior: 'starts slowly',
    budget: 40000
  })
  t.deepEqual(result, { code: 0, stdout: 'slow|resolved' })
})

const DOCUMENTS = {
  'declared charset': {
    type: 'text/html; charset=iso-8859-1',
    body: Buffer.from('<p>caf\xe9</p>', 'latin1'),
    text: 'café'
  },
  'meta charset': {
    body: Buffer.from('<meta charset="iso-8859-1"><p>caf\xe9</p>', 'latin1'),
    text: 'café'
  },
  'no charset': { body: '<p>café</p>', text: 'café' },
  xhtml: {
    type: 'application/xhtml+xml',
    body: '<html xmlns="http://www.w3.org/1999/xhtml"><title/><p>ok</p></html>',
    text: 'ok'
  },
  'noscript in the head': {
    body: '<noscript><p>ok</p></noscript>',
    text: 'ok'
  },
  'noscript in the body': {
    body: '<body><noscript><p>hidden</p></noscript><p>ok</p></body>',
    text: 'ok'
  },
  'blank lines at the start of a pre': {
    body: `<pre>${'\n'.repeat(20)}</pre><p>ok</p>`,
    text: 'ok'
  },
  'a comment with a blank line at the start of a pre': {
    body: '<pre><!--\n--></pre><p>ok</p>',
    text: 'ok'
  },
  'no content type': { type: null, body: '<p>ok</p>', text: 'ok' },
  'empty content type': { type: '', body: '<p>ok</p>', text: 'ok' },
  'malformed content type': { type: 'html', body: '<p>ok</p>', text: 'ok' },
  'legacy charset': {
    type: 'text/html; charset=euc-kr',
    body: Buffer.from([0x3c, 0x70, 0x3e, 0x8c, 0x63, 0xb9, 0xe6]),
    text: '똠방'
  },
  'xml ignores the meta charset': {
    type: 'application/xhtml+xml',
    body: '<html xmlns="http://www.w3.org/1999/xhtml"><meta charset="iso-8859-1"/><p>café</p></html>',
    text: 'café'
  },
  'a type that only starts like xml': {
    type: 'application/xml-dtd',
    body: '<p>ok</p><br>',
    text: 'ok'
  },
  'compressed within the size limit': {
    encoding: 'gzip',
    body: gzipSync('<p>ok</p>' + ' '.repeat(4 * 1024 * 1024)),
    text: 'ok'
  },
  'compressed beyond the size limit': {
    encoding: 'gzip',
    body: gzipSync('<p>ok</p>' + ' '.repeat(5 * 1024 * 1024)),
    text: ''
  },
  'failed response': { status: 404, body: '<p>not found</p>', text: '' }
}

for (const [name, { text, ...route }] of Object.entries(DOCUMENTS)) {
  test.serial(`reads the document: ${name}`, async t => {
    const origin = await serve(t, { '/': route })
    const $ = cheerio.load('<iframe src="/"></iframe>')
    const $iframe = await loadIframe(origin, $, { timeout: LOAD_TIMEOUT_MS })
    t.is($iframe('p').text(), text)
  })
}

test.serial(
  'sends the page as an encoded referer without its credentials',
  async t => {
    const origin = await serve(t, { '/': { body: '<p>ok</p>' } })
    const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
    const $iframe = await loadIframe(
      'https://user:secret@example.com/日本#fragment',
      $,
      { timeout: LOAD_TIMEOUT_MS }
    )
    t.is($iframe('p').text(), 'ok')
    t.is(t.context.headers.referer, 'https://example.com/%E6%97%A5%E6%9C%AC')
  }
)

for (const timeout of [-1, NaN, -Infinity, 0]) {
  test.serial(`never rejects because of the timeout: ${timeout}`, async t => {
    const $ = cheerio.load('<iframe src="data:text/html,<p>ok</p>"></iframe>')
    await t.notThrowsAsync(loadIframe('https://example.com', $, { timeout }))
  })
}

test.serial('a fractional timeout waits for the iframe', async t => {
  const $ = cheerio.load('<iframe src="data:text/html,<p>ok</p>"></iframe>')
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS + 0.7
  })
  t.is($iframe('p').text(), 'ok')
})

test.serial('resolves the iframe against the base of the page', async t => {
  const origin = await serve(t, { '/player': { body: '<p>ok</p>' } })
  const $ = cheerio.load(
    `<base href="${origin}/"><iframe src="player"></iframe>`
  )
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
})

test.serial('never opens a file linked by the page', async t => {
  const file = createMarker(t)
  fs.writeFileSync(file, 'p { color: red }')
  const origin = await serve(t, {
    '/': {
      body: `<link rel="stylesheet" href="file://${file}">
        <style>@import url(file://${file});</style><p>ok</p>`
    }
  })
  const result = await loadInChild({
    src: `${origin}/`,
    timeout: LOAD_TIMEOUT_MS,
    behavior: 'reports reads',
    watchedFile: file,
    budget: 40000
  })
  t.deepEqual(result, { code: 0, stdout: 'ok|resolved' })
})

test.serial('never reads a local file', async t => {
  const file = createMarker(t)
  fs.writeFileSync(file, '<p>secret</p>')
  const $ = cheerio.load(`<iframe src="file://${file}"></iframe>`)
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), '')
})

test('a timeout beyond the timer range still waits for the iframe', async t => {
  const $ = cheerio.load('<iframe src="data:text/html,<p>loaded</p>"></iframe>')
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: Infinity
  })
  t.is($iframe('p').text(), 'loaded')
})

test('resolves empty when there is no iframe', async t => {
  const $ = cheerio.load('<p>no iframe</p>')
  const $iframe = await loadIframe('https://example.com', $)
  t.is($iframe.html(), '<html><head></head><body></body></html>')
})

test('resolves empty when the page cannot be loaded', async t => {
  const $ = cheerio.load('<iframe src="https://example.com"></iframe>')
  const $iframe = await loadIframe('not a url', $)
  t.is($iframe.html(), '<html><head></head><body></body></html>')
})

const createMarker = t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'load-iframe-'))
  t.teardown(() => fs.rmSync(directory, { recursive: true, force: true }))
  return path.join(directory, 'marker')
}

const writeMarker = marker =>
  `window.constructor.constructor('return process')().getBuiltinModule('fs').writeFileSync('${marker}', '')`

const SCRIPT_ENTRY_POINTS = {
  'inline script': code => ({
    '/': { body: `<script>${code}</script><p>ok</p>` }
  }),
  'event handler': code => ({
    '/': { body: `<body onload="${code}"><p>ok</p></body>` }
  }),
  'javascript: url': code => ({
    '/': { body: `<iframe src="javascript:${code}"></iframe><p>ok</p>` }
  })
}

for (const [name, routes] of Object.entries(SCRIPT_ENTRY_POINTS)) {
  test.serial(`never runs the code of the page: ${name}`, async t => {
    const marker = createMarker(t)
    const origin = await serve(t, routes(writeMarker(marker)))
    const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
    const $iframe = await loadIframe('https://example.com', $, {
      timeout: LOAD_TIMEOUT_MS
    })
    t.is($iframe('p').text(), 'ok')
    t.false(fs.existsSync(marker))
  })
}

test.serial('never runs the code of the embedding page', async t => {
  const marker = createMarker(t)
  const $ = cheerio.load(
    `<script>${writeMarker(
      marker
    )}</script><iframe src="data:text/html,<p>ok</p>"></iframe>`
  )
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
  t.false(fs.existsSync(marker))
})

test.serial('requests only the document of the iframe', async t => {
  const requested = []
  const slow = { body: '', delay: 60000 }
  const origin = await serve(
    t,
    {
      '/': {
        body: `<link rel="stylesheet" href="/style.css">
          <script src="/script.js"></script>
          <iframe src="/nested"></iframe>
          <noscript><iframe src="/noscript"></iframe></noscript>
          <p>ok</p>`
      },
      '/style.css': slow,
      '/script.js': slow,
      '/nested': slow,
      '/noscript': slow
    },
    requested
  )
  const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
  t.deepEqual(requested, ['/'])
})

const formattingTags = (length, toTag) =>
  Array.from({ length }, (_, i) => toTag(i)).join('')

const HOSTILE_DOCUMENTS = {
  'formatting tags that multiply': {
    body: '<p>' + formattingTags(3000, i => `<b a=${i}>`) + '<p>x'.repeat(3000)
  },
  'long attributes that multiply': {
    body:
      '<p>' +
      formattingTags(5, i => `<b a${i}="${'y'.repeat(20000)}">`) +
      '<p>x'.repeat(2000)
  },
  'xml tags that multiply when parsed as html': {
    type: 'application/xml',
    body:
      '<r><p/>' +
      formattingTags(100, i => `<b a="${i}"/>`) +
      '<p>x</p>'.repeat(10000) +
      '</r>'
  },
  'more elements than fit in memory': { body: '<br>'.repeat(1200000) },
  'deep nesting': { body: '<div>'.repeat(200000), timeout: 1000 }
}

for (const [name, { timeout = LOAD_TIMEOUT_MS, ...route }] of Object.entries(
  HOSTILE_DOCUMENTS
)) {
  test.serial(`survives a hostile document: ${name}`, async t => {
    const origin = await serve(t, { '/': route })
    const result = await loadInChild({
      src: `${origin}/`,
      timeout,
      budget: 60000,
      nodeOptions: ['--max-old-space-size=512']
    })
    t.deepEqual(result, { code: 0, stdout: '|resolved' })
  })
}

test.serial(
  'the worker heap is limited whatever the heap of the process',
  async t => {
    const result = await loadInChild({
      src: 'data:text/html,<p>ok</p>',
      timeout: LOAD_TIMEOUT_MS,
      behavior: 'reports its heap limit',
      budget: 40000,
      nodeOptions: ['--max-old-space-size=4096']
    })
    t.deepEqual(result, { code: 0, stdout: '512|ok|resolved' })
  }
)

test.serial(
  'the worker heap never exceeds the heap of the process',
  async t => {
    const { code, stdout } = await loadInChild({
      src: 'data:text/html,<p>ok</p>',
      timeout: LOAD_TIMEOUT_MS,
      behavior: 'reports its heap limit',
      budget: 40000,
      nodeOptions: ['--max-old-space-size=200']
    })
    const [heapLimit, ...rest] = stdout.split('|')
    t.is(code, 0)
    t.true(Number(heapLimit) < 512)
    t.deepEqual(rest, ['ok', 'resolved'])
  }
)

test.serial('a page that multiplies stays small in the result', async t => {
  const { type, body } =
    HOSTILE_DOCUMENTS['xml tags that multiply when parsed as html']
  const origin = await serve(t, { '/': { type, body } })
  const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('b').length, 0)
})

const LARGE_DOCUMENTS = {
  'long script': `<script>${'var a = 1;'.repeat(450000)}</script><p>ok</p>`,
  'many elements': '<div><b>x</b></div>'.repeat(45000) + '<p>ok</p>'
}

for (const [name, body] of Object.entries(LARGE_DOCUMENTS)) {
  test.serial(`reads a large ordinary document: ${name}`, async t => {
    const origin = await serve(t, { '/': { body } })
    const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
    const $iframe = await loadIframe('https://example.com', $, {
      timeout: LOAD_TIMEOUT_MS
    })
    t.is($iframe('p').text(), 'ok')
  })
}

const REJECTED_DOCUMENTS = {
  'too many elements for its amount of text':
    `<p title="${'y'.repeat(2.4 * 1024 * 1024)}">x</p>` + '<br>'.repeat(130000),
  'too many elements': '<p>x</p>' + '<br>'.repeat(150000),
  'too many attributes in one element':
    '<p ' + formattingTags(1001, i => `a${i} `) + '>x</p>',
  'too much nesting for its size':
    '<p>x</p>' + '<span>'.repeat(2500) + '<p></p>'.repeat(30000),
  'a different document every time it is parsed': '<plaintext><p>x</p>'
}

for (const [name, body] of Object.entries(REJECTED_DOCUMENTS)) {
  test.serial(`resolves empty for ${name}`, async t => {
    const origin = await serve(t, { '/': { body } })
    const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
    const $iframe = await loadIframe('https://example.com', $, {
      timeout: LOAD_TIMEOUT_MS
    })
    t.is($iframe.html(), '<html><head></head><body></body></html>')
  })
}

test.serial('the result does not change when it is parsed again', async t => {
  const body =
    '<math><mtext><table><mglyph><style><!--</style><img title="--&gt;&lt;p&gt;x&lt;/p&gt;">'
  const origin = await serve(t, { '/': { body } })
  const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is(cheerio.load($iframe.html()).html(), $iframe.html())
})

test.serial('never picks an iframe or a base inside a template', async t => {
  const origin = await serve(t, { '/player': { body: '<p>ok</p>' } })
  const $ = cheerio.load(
    `<template><base href="http://127.0.0.1:1/"><iframe src="/other"></iframe></template><base href="${origin}/"><iframe src="player"></iframe>`
  )
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
})

test.serial('a slow document never blocks the main thread', async t => {
  const body = '<span>'.repeat(2000) + '</x>'.repeat(30000)
  const origin = await serve(t, { '/': { body } })
  const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
  const histogram = monitorEventLoopDelay()
  histogram.enable()
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  await new Promise(resolve => setTimeout(resolve, 50))
  histogram.disable()
  t.is($iframe('span').length, 2000)
  const parseStart = performance.now()
  cheerio.load(body, { scriptingEnabled: false })
  const parseDuration = performance.now() - parseStart
  t.true(histogram.max / 1e6 < parseDuration / 2)
})

test.serial('finds the iframe of a large page', async t => {
  const origin = await serve(t, { '/player': { body: '<p>ok</p>' } })
  const $ = cheerio.load(
    `<base href="${origin}/">${'<div><p>text</p></div>'.repeat(
      500000
    )}<iframe src="player"></iframe>`
  )
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
})

test.serial('finds an iframe inside noscript', async t => {
  const origin = await serve(t, { '/': { body: '<p>ok</p>' } })
  const $ = cheerio.load(
    `<body><noscript><iframe src="${origin}/"></iframe></noscript></body>`
  )
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: LOAD_TIMEOUT_MS
  })
  t.is($iframe('p').text(), 'ok')
})

test.serial('identifies itself with a user agent and a language', async t => {
  const origin = await serve(t, { '/': { body: '<p>ok</p>' } })
  const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
  await loadIframe('https://example.com', $, { timeout: LOAD_TIMEOUT_MS })
  t.regex(t.context.headers['user-agent'], /jsdom/)
  t.is(t.context.headers['accept-language'], 'en')
})

test.serial('survives a document sent byte by byte', async t => {
  const bytes = 2 * 1024 * 1024
  const server = net.createServer(socket => {
    socket.on('error', () => {})
    socket.once('data', () =>
      socket.end(
        'HTTP/1.1 200 OK\r\ncontent-type: text/html\r\n' +
          'transfer-encoding: chunked\r\n\r\n9\r\n<p>ok</p>\r\n' +
          '1\r\n \r\n'.repeat(bytes) +
          '0\r\n\r\n'
      )
    )
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => server.close())
  const result = await loadInChild({
    src: `http://127.0.0.1:${server.address().port}/`,
    timeout: LOAD_TIMEOUT_MS,
    budget: 40000,
    nodeOptions: ['--max-old-space-size=200']
  })
  t.deepEqual(result, { code: 0, stdout: 'ok|resolved' })
})
