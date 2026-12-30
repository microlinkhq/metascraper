'use strict'

const cheerio = require('cheerio')
const { execFile } = require('child_process')
const { once } = require('events')
const http = require('http')
const path = require('path')
const { promisify } = require('util')
const test = require('ava').default

const { defaultGetIframe } = require('..')

const PAGE_URL = 'https://example.com'

const ALLOW_LOOPBACK_PATH = path.resolve(__dirname, 'helpers/allow-loopback.js')

const serve = async (t, body) => {
  const requested = []
  const server = http.createServer((req, res) => {
    requested.push(req.url)
    res.setHeader('content-type', 'text/html')
    res.end(body)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => server.close())
  return { origin: `http://127.0.0.1:${server.address().port}`, requested }
}

const loadInOrder = async ($, origin, paths) => {
  const texts = []
  for (const pathname of paths) {
    const $iframe = await defaultGetIframe(PAGE_URL, $, {
      src: `${origin}${pathname}`
    })
    texts.push($iframe('p').text())
  }
  return texts
}

const HEAVY_DOCUMENTS = {
  elements: '<p>ok</p>' + '<br>'.repeat(130000),
  'attribute names': `<p>ok</p><b ${'a'.repeat(4.7 * 1024 * 1024)}>x</b>`,
  text: `<p>ok</p><script>${' '.repeat(4.7 * 1024 * 1024)}</script>`
}

for (const [name, body] of Object.entries(HEAVY_DOCUMENTS)) {
  test.serial(
    `stops loading once a page has too many iframe ${name}`,
    async t => {
      const { origin, requested } = await serve(t, body)
      const $ = cheerio.load('')
      const paths = ['/1', '/2', '/3', '/4']
      t.deepEqual(await loadInOrder($, origin, paths), ['ok', 'ok', '', ''])
      t.deepEqual(requested, ['/1', '/2', '/3'])
    }
  )
}

test.serial(
  'stops loading once a page has too many iframe tag names',
  async t => {
    const { origin } = await serve(
      t,
      `<p>ok</p><${'a'.repeat(2.4 * 1024 * 1024)}>`
    )
    const paths = ['/1', '/2', '/3', '/4', '/5']
    const texts = await loadInOrder(cheerio.load(''), origin, paths)
    t.deepEqual(texts, ['ok', 'ok', 'ok', 'ok', ''])
  }
)

test.serial('each page has its own limit', async t => {
  const { origin } = await serve(t, HEAVY_DOCUMENTS.elements)
  const paths = ['/1', '/2', '/3']
  await loadInOrder(cheerio.load(''), origin, paths)
  t.deepEqual(await loadInOrder(cheerio.load(''), origin, ['/1']), ['ok'])
})

test.serial('loads many ordinary iframes', async t => {
  const { origin } = await serve(t, '<p>ok</p>' + '<div>x</div>'.repeat(1000))
  const paths = Array.from({ length: 20 }, (_, i) => `/${i}`)
  t.deepEqual(
    await loadInOrder(cheerio.load(''), origin, paths),
    paths.map(() => 'ok')
  )
})

test.serial('loads a deeply nested document', async t => {
  const { origin } = await serve(t, '<p>ok</p>' + '<div>'.repeat(2500))
  t.deepEqual(await loadInOrder(cheerio.load(''), origin, ['/']), ['ok'])
})

test.serial('loads the same iframe once for every caller', async t => {
  const { origin, requested } = await serve(t, '<p>ok</p>')
  const $ = cheerio.load('')
  await Promise.all([
    loadInOrder($, origin, ['/1', '/2']),
    loadInOrder($, origin, ['/1', '/2'])
  ])
  t.deepEqual(requested, ['/1', '/2'])
})

const HEAP_SCRIPT = `
  const cheerio = require('cheerio')
  const { defaultGetIframe } = require('./src')
  const $ = cheerio.load('')
  const load = async () => {
    for (const path of ['/1', '/2', '/3', '/4']) {
      await defaultGetIframe('https://example.com', $, { src: process.env.ORIGIN + path })
    }
  }
  load().then(() => process.stdout.write('done'))
`

const RETAINED_DOCUMENTS = {
  text: `<p>${'y'.repeat(4.7 * 1024 * 1024)}`,
  attribute: `<p a="${'y'.repeat(4.7 * 1024 * 1024)}">`,
  elements: '<br>'.repeat(130000)
}

for (const [name, body] of Object.entries(RETAINED_DOCUMENTS)) {
  test.serial(`several iframes fit in a small heap: ${name}`, async t => {
    const { origin } = await serve(t, body)
    const { stdout } = await promisify(execFile)(
      process.execPath,
      [
        '--max-old-space-size=400',
        '--require',
        ALLOW_LOOPBACK_PATH,
        '-e',
        HEAP_SCRIPT
      ],
      {
        cwd: path.resolve(__dirname, '..'),
        env: { ...process.env, ORIGIN: origin }
      }
    )
    t.is(stdout, 'done')
  })
}

const WARM_SCRIPT = `
  const cheerio = require('cheerio')
  const { documentSize } = require('./src/load-iframe/document-size')
  const ordinary = cheerio.load('<div class="a"><p id="b">text</p></div>'.repeat(200))
  for (let i = 0; i < 2000; i++) documentSize(ordinary)
  const documents = []
  for (let i = 0; i < 4; i++) {
    const $ = cheerio.load('<p>' + 'y'.repeat(4.7 * 1024 * 1024))
    documentSize($)
    documents.push($)
  }
  process.stdout.write(String(documents.length))
`

test.serial('text stays small in memory once the process is warm', async t => {
  const { stdout } = await promisify(execFile)(
    process.execPath,
    [
      '--max-old-space-size=400',
      '--no-concurrent-recompilation',
      '-e',
      WARM_SCRIPT
    ],
    { cwd: path.resolve(__dirname, '..') }
  )
  t.is(stdout, '4')
})
