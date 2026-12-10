'use strict'

const fs = require('fs')
const path = require('path')

const SCRAPERS = require('./scrapers')
const URLS = require('./urls')

const FETCH_TIMEOUT_MS = 15000
const SCRAPE_TIMEOUT_MS = 30000

const withTimeout = (promise, ms) => {
  let timer
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

/**
 * Run.
 */

function run () {
  console.log('Fetching the results for each scraper...')

  return getResults().then(results => {
    console.log('Removing the old results...')
    const dir = path.resolve(__dirname, 'results')
    fs.rmSync(dir, { recursive: true, force: true })
    fs.mkdirSync(dir, { recursive: true })

    results.forEach(result => {
      const file = path.resolve(dir, `${result.name}.json`)
      const string = JSON.stringify(result.results, null, 2)
      fs.writeFileSync(file, string)
    })

    console.log('Success! The results have been compiled for each scraper.')
  })
}

/**
 * Get the metadata results, failing when no url could be fetched so the
 * previous results are kept.
 *
 * @param {Array} urls
 * @return {Promise} results
 */

function getResults (urls = URLS) {
  return getPages(urls).then(pages => {
    if (pages.length === 0) throw new Error('No page could be fetched')
    const fetchedUrls = pages.map(page => page.url)
    const htmls = pages.map(page => page.html)
    return getScrapersResults(SCRAPERS, fetchedUrls, htmls)
  })
}

/**
 * Get the metadata results from all `SCRAPERS` and `urls` and `htmls`.
 *
 * @param {Array} SCRAPERS
 * @param {Array} urls
 * @param {Array} htmls
 * @return {Promise} results
 */

function getScrapersResults (SCRAPERS, urls, htmls) {
  return Promise.all(
    SCRAPERS.map(SCRAPER => {
      return getScraperResults(SCRAPER, urls, htmls).then(results => {
        const failed = results.filter(result => result.error).length
        console.log(
          `${SCRAPER.name}: ${failed} of ${results.length} pages failed`
        )
        return {
          name: SCRAPER.name,
          results
        }
      })
    })
  )
}

/**
 * Get metadata results from a single `SCRAPER` and `urls` and `htmls`.
 *
 * @param {Object} SCRAPER
 * @param {Array} urls
 * @param {Array} htmls
 * @param {Number} timeoutMs
 * @return {Promise} results
 */

function getScraperResults (
  SCRAPER,
  urls,
  htmls,
  timeoutMs = SCRAPE_TIMEOUT_MS
) {
  return Promise.all(
    urls.map((url, i) => {
      const html = htmls[i]
      const name = SCRAPER.name
      const Module = require(name)
      return withTimeout(SCRAPER.scrape(Module, url, html), timeoutMs)
        .then(metadata => SCRAPER.normalize(metadata))
        .catch(error => ({ url, error: error.message }))
    })
  )
}

/**
 * Get the html of every url in `urls` that answers with a 2xx status,
 * skipping the ones that fail.
 *
 * @param {Array} urls
 * @param {Number} timeoutMs
 * @return {Promise} pages
 */

function getPages (urls, timeoutMs = FETCH_TIMEOUT_MS) {
  return Promise.all(
    urls.map(url =>
      fetch(url, { signal: AbortSignal.timeout(timeoutMs) })
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.text()
        })
        .then(
          html => ({ url, html }),
          error => {
            console.log(
              `Skipping ${url}: ${error.cause?.code ?? error.message}`
            )
            return null
          }
        )
    )
  ).then(pages => pages.filter(Boolean))
}

if (require.main === module) run()

module.exports = {
  getPages,
  getResults,
  getScraperResults,
  getScrapersResults,
  withTimeout
}
