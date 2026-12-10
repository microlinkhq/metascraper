'use strict'

const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const http = require('node:http')
const path = require('node:path')

const {
  getPages,
  getResults,
  getScraperResults,
  getScrapersResults,
  withTimeout
} = require('./index')
const SCRAPERS = require('./scrapers')
const { dependencies } = require('./package.json')

const ARTICLE = `<!doctype html>
<html>
  <head>
    <title>Benchmark article</title>
    <meta property="og:title" content="Benchmark article" />
    <meta property="og:description" content="An article to scrape" />
    <meta property="og:image" content="https://example.com/cover.png" />
    <meta property="og:url" content="https://example.com/article" />
    <meta property="og:site_name" content="Example" />
    <meta property="article:published_time" content="2016-01-02T00:00:00.000Z" />
    <meta name="author" content="Jane Doe" />
  </head>
  <body><article><h1>Benchmark article</h1><p>Body text.</p></article></body>
</html>`

const TWITTER_ARTICLE = `<!doctype html>
<html>
  <head>
    <meta name="twitter:creator" content="@jane" />
    <meta name="twitter:site" content="@example" />
    <meta name="twitter:title" content="Twitter article" />
    <meta name="twitter:description" content="A card to scrape" />
    <meta name="twitter:image" content="https://example.com/card.png" />
  </head>
  <body></body>
</html>`

const MEASURED_FIELDS = [
  ...readFileSync(path.resolve(__dirname, 'README.md'), 'utf8').matchAll(
    /^###### `(\w+)`$/gm
  )
].map(([, field]) => field)

const NEVER_RESPONDS_MS = 60000

const FAILS_ON_FAIL_HTML = {
  name: 'node:path',
  scrape: (Module, url, html) =>
    html === 'fail'
      ? Promise.reject(new Error('boom'))
      : Promise.resolve({ title: html }),
  normalize: results => results
}

let server
let origin

before(async () => {
  server = http.createServer((req, res) => {
    if (req.url === '/article') {
      res.writeHead(200, { 'content-type': 'text/html' })
      return res.end(ARTICLE)
    }
    if (req.url === '/unauthorized') {
      res.writeHead(401, { 'content-type': 'text/html' })
      return res.end('<title>401 Unauthorized</title>')
    }
    if (req.url === '/forbidden') {
      res.writeHead(403, { 'content-type': 'text/html' })
      return res.end('<title>Are you a robot?</title>')
    }
    if (req.url === '/server-error') {
      res.writeHead(500)
      return res.end()
    }
    setTimeout(() => res.end(), NEVER_RESPONDS_MS).unref()
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  origin = `http://127.0.0.1:${server.address().port}`
})

after(() => {
  server.closeAllConnections()
  server.close()
})

test('getPages keeps the pages that answer with a 2xx status', async () => {
  const pages = await getPages([`${origin}/article`])
  assert.deepEqual(pages, [{ url: `${origin}/article`, html: ARTICLE }])
})

const captureLogs = t => {
  const log = t.mock.method(console, 'log', () => {})
  return () => log.mock.calls.map(call => call.arguments.join(' '))
}

test('getPages skips the pages that answer with an error status', async t => {
  const logs = captureLogs(t)
  const urls = ['/unauthorized', '/forbidden', '/server-error'].map(
    pathname => `${origin}${pathname}`
  )
  assert.deepEqual(await getPages(urls), [])
  assert.deepEqual(logs(), [
    `Skipping ${origin}/unauthorized: HTTP 401`,
    `Skipping ${origin}/forbidden: HTTP 403`,
    `Skipping ${origin}/server-error: HTTP 500`
  ])
})

const closedPortUrl = async () => {
  const closed = http.createServer()
  await new Promise(resolve => closed.listen(0, '127.0.0.1', resolve))
  const { port } = closed.address()
  await new Promise(resolve => closed.close(resolve))
  return `http://127.0.0.1:${port}/article`
}

test('getPages skips the pages it cannot reach', async t => {
  const unreachable = await closedPortUrl()
  const logs = captureLogs(t)
  const pages = await getPages([unreachable, `${origin}/article`])
  assert.deepEqual(
    pages.map(page => page.url),
    [`${origin}/article`]
  )
  assert.deepEqual(logs(), [`Skipping ${unreachable}: ECONNREFUSED`])
})

test(
  'getPages skips the pages that do not answer in time',
  { timeout: 5000 },
  async t => {
    const logs = captureLogs(t)
    assert.deepEqual(await getPages([`${origin}/hang`], 100), [])
    assert.deepEqual(logs(), [
      `Skipping ${origin}/hang: The operation was aborted due to timeout`
    ])
  }
)

test('getResults scrapes the pages it could fetch', async t => {
  const unreachable = await closedPortUrl()
  captureLogs(t)
  const results = await getResults([unreachable, `${origin}/article`])
  assert.deepEqual(
    results.map(({ name, results }) => [name, results.length]),
    SCRAPERS.map(({ name }) => [name, 1])
  )
})

test('getResults fails when no page could be fetched', async t => {
  const unreachable = await closedPortUrl()
  captureLogs(t)
  await assert.rejects(getResults([unreachable]), {
    message: 'No page could be fetched'
  })
})

test('withTimeout resolves with the value when it settles in time', async () => {
  assert.equal(await withTimeout(Promise.resolve('value'), 1000), 'value')
})

test('withTimeout rejects when the promise does not settle in time', async () => {
  await assert.rejects(withTimeout(new Promise(() => {}), 10), {
    message: 'timed out after 10ms'
  })
})

test('withTimeout clears its timer once the promise settles', async () => {
  const countTimers = () =>
    process.getActiveResourcesInfo().filter(type => type === 'Timeout').length
  const timersBefore = countTimers()
  await withTimeout(Promise.resolve('value'), NEVER_RESPONDS_MS)
  assert.equal(countTimers(), timersBefore)
})

test('getScraperResults records a failed scrape and keeps the others', async () => {
  const results = await getScraperResults(
    FAILS_ON_FAIL_HTML,
    ['https://a.test', 'https://b.test'],
    ['ok', 'fail']
  )
  assert.deepEqual(results, [
    { title: 'ok' },
    { url: 'https://b.test', error: 'boom' }
  ])
})

test('getScraperResults records a scrape that throws synchronously', async () => {
  const SCRAPER = {
    name: 'node:path',
    scrape: () => {
      throw new Error('sync boom')
    },
    normalize: results => results
  }
  const results = await getScraperResults(SCRAPER, ['https://a.test'], ['html'])
  assert.deepEqual(results, [{ url: 'https://a.test', error: 'sync boom' }])
})

test('getScraperResults records a scrape that never settles', async () => {
  const SCRAPER = {
    name: 'node:path',
    scrape: () => new Promise(() => {}),
    normalize: results => results
  }
  const results = await getScraperResults(
    SCRAPER,
    ['https://a.test'],
    ['html'],
    10
  )
  assert.deepEqual(results, [
    { url: 'https://a.test', error: 'timed out after 10ms' }
  ])
})

test('getScrapersResults reports how many pages each scraper failed', async t => {
  const logs = captureLogs(t)
  const results = await getScrapersResults(
    [FAILS_ON_FAIL_HTML],
    ['https://a.test', 'https://b.test', 'https://c.test'],
    ['ok', 'fail', 'ok']
  )
  assert.deepEqual(results, [
    {
      name: 'node:path',
      results: [
        { title: 'ok' },
        { url: 'https://b.test', error: 'boom' },
        { title: 'ok' }
      ]
    }
  ])
  assert.deepEqual(logs(), ['node:path: 1 of 3 pages failed'])
})

for (const SCRAPER of SCRAPERS) {
  test(`${SCRAPER.name} reads an article and reports every measured field`, async () => {
    const url = `${origin}/article`
    const [result] = await getScraperResults(SCRAPER, [url], [ARTICLE])
    assert.equal(result.error, undefined)
    assert.equal(result.title, 'Benchmark article')
    assert.equal(result.image, 'https://example.com/cover.png')
    const unreported = MEASURED_FIELDS.filter(field => !(field in result))
    assert.deepEqual(unreported, [])
  })
}

test('metascraper reads every measured field of an article', async () => {
  const metascraper = SCRAPERS.find(SCRAPER => SCRAPER.name === 'metascraper')
  const [result] = await getScraperResults(
    metascraper,
    ['https://example.com/article'],
    [ARTICLE]
  )
  const missing = MEASURED_FIELDS.filter(field => !result[field])
  assert.deepEqual(missing, [])
})

test('open-graph-scraper reads every field of the Open Graph tags', async () => {
  const ogs = SCRAPERS.find(SCRAPER => SCRAPER.name === 'open-graph-scraper')
  const [result] = await getScraperResults(ogs, [origin], [ARTICLE])
  assert.deepEqual(result, {
    author: null,
    date: '2016-01-02T00:00:00.000Z',
    description: 'An article to scrape',
    image: 'https://example.com/cover.png',
    publisher: 'Example',
    title: 'Benchmark article',
    url: 'https://example.com/article'
  })
})

test('open-graph-scraper falls back to the Twitter card tags', async () => {
  const ogs = SCRAPERS.find(SCRAPER => SCRAPER.name === 'open-graph-scraper')
  const [result] = await getScraperResults(ogs, [origin], [TWITTER_ARTICLE])
  assert.deepEqual(result, {
    author: '@jane',
    date: null,
    description: 'A card to scrape',
    image: 'https://example.com/card.png',
    publisher: '@example',
    title: 'Twitter article',
    url: null
  })
})

test('open-graph-scraper records the error of a page it rejects', async () => {
  const ogs = SCRAPERS.find(SCRAPER => SCRAPER.name === 'open-graph-scraper')
  const [result] = await getScraperResults(ogs, [origin], [''])
  assert.deepEqual(result, { url: origin, error: 'Invalid URL' })
})

test('package.json depends on exactly the modules the scrapers load', () => {
  const source = readFileSync(path.resolve(__dirname, 'scrapers.js'), 'utf8')
  const required = [...source.matchAll(/require\('([^']+)'\)/g)].map(
    ([, name]) => name
  )
  const loaded = new Set([
    ...SCRAPERS.map(SCRAPER => SCRAPER.name),
    ...required
  ])
  assert.deepEqual([...loaded].sort(), Object.keys(dependencies).sort())
})
