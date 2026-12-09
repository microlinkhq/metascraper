'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const { getOembedUrl } = require('../src/from-html')

test('detect from `application/json+oembed`', t => {
  const url = 'https://example.com'
  const oembedUrl = 'https://example.com'
  const html = `
      <!DOCTYPE html>
        <html lang="en">
        <head><link rel="alternate" type="application/json+oembed" href="${oembedUrl}"></head>
        <body></body>
      </html>
      `
  const jsonUrl = getOembedUrl(url, cheerio.load(html))
  t.is(jsonUrl, `${oembedUrl}/`)
})

test('detect oEmbed URL from `text/xml+oembed`', t => {
  const url = 'https://example.com/'
  const html = `
      <!DOCTYPE html>
        <html lang="en">
        <head><link rel="alternate" type="text/xml+oembed" href="${url}"></head>
        <body></body>
      </html>
      `
  const jsonUrl = getOembedUrl(url, cheerio.load(html))
  t.is(jsonUrl, url)
})

test('ensure output URL is absolute', t => {
  const oembedUrl = '/wp-json/oembed.js'
  const url = 'https://example.com'
  const html = `
      <!DOCTYPE html>
        <html lang="en">
        <head><link rel="alternate" type="text/xml+oembed" href="${oembedUrl}"></head>
        <body></body>
      </html>
      `
  const jsonUrl = getOembedUrl(url, cheerio.load(html))
  t.is(jsonUrl, `${url}${oembedUrl}`)
})

test('an unresolvable href yields no oEmbed URL', t => {
  const $ = cheerio.load(
    '<link type="application/json+oembed" href="javascript:void(0)">'
  )
  t.is(getOembedUrl('https://example.com', $), undefined)
})

test('an href that fails to parse yields no oEmbed URL', t => {
  const $ = cheerio.load(
    '<link type="application/json+oembed" href="http://[bad">'
  )
  t.is(getOembedUrl('https://example.com', $), undefined)
})

test('prefer `application/json+oembed` over `text/xml+oembed`', t => {
  const $ = cheerio.load(`
    <link type="text/xml+oembed" href="https://example.com/xml">
    <link type="application/json+oembed" href="https://example.com/json">
  `)
  t.is(getOembedUrl('https://example.com', $), 'https://example.com/json')
})

test('an unresolvable `application/json+oembed` falls back to `text/xml+oembed`', t => {
  const $ = cheerio.load(`
    <link type="application/json+oembed" href="javascript:void(0)">
    <link type="text/xml+oembed" href="https://example.com/xml">
  `)
  t.is(getOembedUrl('https://example.com', $), 'https://example.com/xml')
})

test('an empty `application/json+oembed` href falls back to `text/xml+oembed`', t => {
  const $ = cheerio.load(`
    <link type="application/json+oembed" href="">
    <link type="text/xml+oembed" href="https://example.com/xml">
  `)
  t.is(getOembedUrl('https://example.com', $), 'https://example.com/xml')
})

test('an unresolvable link falls back to the next link of the same type', t => {
  const $ = cheerio.load(`
    <link type="application/json+oembed" href="javascript:void(0)">
    <link type="application/json+oembed" href="https://example.com/json">
  `)
  t.is(getOembedUrl('https://example.com', $), 'https://example.com/json')
})
