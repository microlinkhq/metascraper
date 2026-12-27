'use strict'

const cheerio = require('cheerio')
const { spawn } = require('child_process')
const { once } = require('events')
const fs = require('fs')
const http = require('http')
const os = require('os')
const path = require('path')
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

const serve = async (t, routes, requested = []) => {
  const server = http.createServer((req, res) => {
    requested.push(req.url)
    const { type = 'text/html', body, delay = 0 } = routes[req.url]
    res.setHeader('content-type', type)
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

const loadInChild = async ({ src, timeout, behavior = '', budget }) => {
  const child = spawn(
    process.execPath,
    ['--require', PRELOAD_PATH, '-e', CHILD_SCRIPT],
    {
      cwd: path.resolve(__dirname, '..'),
      stdio: ['ignore', 'pipe', 'inherit'],
      env: {
        ...process.env,
        WORKER_BEHAVIOR: behavior,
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
  const origin = await serve(t, { '/': { body: '<p>slow</p>', delay: 4500 } })
  const result = await loadInChild({
    src: `${origin}/`,
    timeout: 6000,
    behavior: 'starts slowly',
    budget: 15000
  })
  t.deepEqual(result, { code: 0, stdout: 'slow|resolved' })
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

const LOAD_TIMEOUT_MS = 20000

const createMarker = t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'load-iframe-'))
  t.teardown(() => fs.rmSync(directory, { recursive: true, force: true }))
  return path.join(directory, 'marker')
}

const writeMarker = marker =>
  `window.constructor.constructor('return process')().getBuiltinModule('fs').writeFileSync('${marker}', '')`

const SCRIPT_ENTRY_POINTS = {
  'inline script': code => ({ '/': { body: `<script>${code}</script><p>ok</p>` } }),
  'event handler': code => ({
    '/': { body: `<body onload="${code}"><p>ok</p></body>` }
  }),
  'javascript: url': code => ({
    '/': { body: `<iframe src="javascript:${code}"></iframe><p>ok</p>` }
  })
}

for (const [name, routes] of Object.entries(SCRIPT_ENTRY_POINTS)) {
  test(`never runs the code of the page: ${name}`, async t => {
    const marker = createMarker(t)
    const origin = await serve(t, routes(writeMarker(marker)))
    const $ = cheerio.load(`<iframe src="${origin}/"></iframe>`)
    const $iframe = await loadIframe('https://example.com', $, { timeout: LOAD_TIMEOUT_MS })
    t.is($iframe('p').text(), 'ok')
    t.false(fs.existsSync(marker))
  })
}

test('never runs the code of the embedding page', async t => {
  const marker = createMarker(t)
  const $ = cheerio.load(
    `<script>${writeMarker(marker)}</script><iframe src="data:text/html,<p>ok</p>"></iframe>`
  )
  const $iframe = await loadIframe('https://example.com', $, { timeout: LOAD_TIMEOUT_MS })
  t.is($iframe('p').text(), 'ok')
  t.false(fs.existsSync(marker))
})

test('requests only the document of the iframe', async t => {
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
