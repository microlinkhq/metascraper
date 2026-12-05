'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const metascraper = require('metascraper')([
  require('..')(),
  require('metascraper-author')(),
  require('metascraper-date')(),
  require('metascraper-description')(),
  require('metascraper-image')(),
  require('metascraper-lang')(),
  require('metascraper-logo')(),
  require('metascraper-publisher')(),
  require('metascraper-title')(),
  require('metascraper-url')()
])

test('product url for amazon.co.uk', async t => {
  const html = await readFile(
    resolve(__dirname, 'fixtures/amazon-co-uk/product-url.html')
  )
  const url =
    'https://www.amazon.co.uk/Vegetable-Perfection-tasty-recipes-shoots/dp/1849757097/ref=asap_bc?ie=UTF8'
  const { date, ...metadata } = await metascraper({ html, url })

  t.is(typeof date, 'string')
  t.snapshot(metadata)
})

test('ansi url for amazon.com', async t => {
  const html = await readFile(
    resolve(__dirname, 'fixtures/amazon-com/ansi-url.html')
  )
  const url = 'https://www.amazon.com/gp/product/B0057OC5O8/'
  const { date, ...metadata } = await metascraper({ html, url })

  t.is(typeof date, 'string')
  t.snapshot(metadata)
})

test('product url for amazon.com', async t => {
  const html = await readFile(
    resolve(__dirname, 'fixtures/amazon-com/product-url.html')
  )
  const url =
    'https://www.amazon.com/The-Whole-Truth-Shaw-Book-ebook/dp/B0011UCPM4/ref=pd_zg_rss_ts_b_17_6?ie=UTF8&tag=recomshop-22'
  const { date, ...metadata } = await metascraper({ html, url })

  t.is(typeof date, 'string')
  t.snapshot(metadata)
})

test('product url for amazon.es', async t => {
  const html = await readFile(
    resolve(__dirname, 'fixtures/amazon-es/product-url.html')
  )
  const url =
    'https://www.amazon.es/aspirador-Excellence-Programable-limpieza-Silencioso/dp/B01MUGXRT9'
  const { date, ...metadata } = await metascraper({ html, url })

  t.is(typeof date, 'string')
  t.snapshot(metadata)
})

test('product url for amazon.com.be', async t => {
  const html = await readFile(
    resolve(__dirname, 'fixtures/amazon-com-be/product-url.html')
  )
  const url =
    'https://www.amazon.com.be/-/en/BOOSTEADY-Shooting-Goalkeeper-Training-Equipment/dp/B0G5GVX8VK'
  const metadata = await metascraper({ html, url })

  t.is(metadata.publisher, 'Amazon')
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/81Zm6FfAgYL._AC_SL1500_.jpg'
  )
})
