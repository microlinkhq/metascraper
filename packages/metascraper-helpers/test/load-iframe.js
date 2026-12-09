'use strict'

const cheerio = require('cheerio')
const { spawn } = require('child_process')
const { once } = require('events')
const http = require('http')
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

const PROCESS_EXIT_BUDGET_MS = 3000

const assertProcessExitsAfterResolving = ({ timeout }) => {
  const script = `
    const cheerio = require('cheerio')
    const { loadIframe } = require('./src')
    ;(async () => {
      const src = 'data:text/html,<html><body><script>setInterval(() => {}, 1000)<\\\\/script></body></html>'
      const $ = cheerio.load(\`<iframe src="\${src}"></iframe>\`)
      await loadIframe('https://example.com', $, { timeout: ${timeout} })
    })().catch(error => {
      console.error(error)
      process.exit(1)
    })
  `

  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', script], {
      cwd: path.resolve(__dirname, '..'),
      stdio: ['ignore', 'ignore', 'pipe']
    })

    let stderr = ''
    child.stderr.on('data', chunk => {
      stderr += String(chunk)
    })

    const timeoutId = setTimeout(() => {
      child.kill('SIGKILL')
      reject(
        new Error('Child process did not exit in time after loadIframe resolve')
      )
    }, PROCESS_EXIT_BUDGET_MS)

    child.once('exit', code => {
      clearTimeout(timeoutId)
      if (code === 0) return resolve()
      reject(new Error(`Child process failed with code ${code}: ${stderr}`))
    })
  })
}

test.serial('worker does not keep process alive after resolving', async t => {
  await assertProcessExitsAfterResolving({ timeout: 200 })
  t.pass()
})

test.serial(
  'deadline timer does not keep process alive after resolving',
  async t => {
    await assertProcessExitsAfterResolving({ timeout: 10000 })
    t.pass()
  }
)

test.serial('resolves empty when page scripts never yield', async t => {
  const $ = cheerio.load(
    '<iframe src="https://example.com"></iframe><script>while (true) {}</script>'
  )
  const startedAt = Date.now()
  const $iframe = await loadIframe('https://example.com', $, { timeout: 500 })
  t.is($iframe.html(), '<html><head></head><body></body></html>')
  t.true(Date.now() - startedAt < 5000)
})

test('a timeout beyond the timer range still waits for the iframe', async t => {
  const $ = cheerio.load('<iframe src="data:text/html,<p>loaded</p>"></iframe>')
  const $iframe = await loadIframe('https://example.com', $, {
    timeout: Infinity
  })
  t.is($iframe('p').text(), 'loaded')
})

test.serial(
  'slow page startup does not eat into the iframe timeout',
  async t => {
    const server = http.createServer((req, res) =>
      setTimeout(() => res.end('<p>slow</p>'), 1500)
    )
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    t.teardown(() => server.close())
    const src = `http://127.0.0.1:${server.address().port}/`
    const $ = cheerio.load(
      `<script>const end = Date.now() + 1600; while (Date.now() < end) {}</script><iframe src="${src}"></iframe>`
    )
    const $iframe = await loadIframe(src, $, { timeout: 2000 })
    t.is($iframe('p').text(), 'slow')
  }
)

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
