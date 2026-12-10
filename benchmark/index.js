'use strict'

const fs = require('fs')
const path = require('path')

const SCRAPERS = require('./scrapers')
const URLS = require('./urls')

const FETCH_TIMEOUT_MS = 15000
const SCRAPE_TIMEOUT_MS = 30000

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((resolve, reject) =>
      setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms)
    )
  ])

/**
 * Run.
 */

console.log('Fetching the results for each scraper...')

getResults()
  .then(results => {
    console.log('Removing the old results...')
    const dir = path.resolve(__dirname, 'results')
    fs.rmSync(dir, { recursive: true, force: true })

    results.forEach(result => {
      const file = path.resolve(dir, `${result.name}.json`)
      const string = JSON.stringify(result.results, null, 2)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(file, string)
    })

    console.log('Success! The results have been compiled for each scraper.')
    process.exit()
  })
  .catch(err => {
    console.log('An error occurred:')
    console.log()
    console.log(err)
    console.log()
    console.log(err.stack)
  })

/**
 * Get the metadata results.
 *
 * @return {Promise} results
 */

function getResults () {
  return getPages(URLS).then(pages => {
    const urls = pages.map(page => page.url)
    const htmls = pages.map(page => page.html)
    return getScrapersResults(SCRAPERS, urls, htmls)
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
        console.log(
          `${SCRAPER.name}: ${results.filter(r => r.error).length} of ${
            results.length
          } pages failed`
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
 * @return {Promise} results
 */

function getScraperResults (SCRAPER, urls, htmls) {
  return Promise.all(
    urls.map((url, i) => {
      const html = htmls[i]
      const name = SCRAPER.name
      const Module = require(name)
      return withTimeout(SCRAPER.scrape(Module, url, html), SCRAPE_TIMEOUT_MS)
        .then(metadata => SCRAPER.normalize(metadata))
        .catch(error => ({ url, error: error.message }))
    })
  )
}

/**
 * Get the html of every reachable url in `urls`, skipping the ones that fail.
 *
 * @param {Array} urls
 * @return {Promise} pages
 */

function getPages (urls) {
  return Promise.all(
    urls.map(url =>
      fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) })
        .then(res => res.text())
        .then(
          html => ({ url, html }),
          error => {
            console.log(`Skipping ${url}: ${error.cause?.code ?? error.name}`)
            return null
          }
        )
    )
  ).then(pages => pages.filter(Boolean))
}
