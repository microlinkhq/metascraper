'use strict'

const test = require('ava').default

const { isUrlOnDomains } = require('..')

const DOMAINS = ['example.com', 'exam.pl']

test('matches a domain and its subdomains', t => {
  t.true(isUrlOnDomains('https://example.com', DOMAINS))
  t.true(isUrlOnDomains('https://www.example.com/path?q=1', DOMAINS))
  t.true(isUrlOnDomains('https://a.b.example.com', DOMAINS))
  t.true(isUrlOnDomains('https://exam.pl/x', DOMAINS))
})

test('matches regardless of case, port, credentials or a trailing dot', t => {
  t.true(isUrlOnDomains('https://WWW.EXAMPLE.COM/a', DOMAINS))
  t.true(isUrlOnDomains('https://user:pw@example.com:8080/a', DOMAINS))
  t.true(isUrlOnDomains('https://example.com./a', DOMAINS))
})

test('does not match lookalike hosts', t => {
  t.false(isUrlOnDomains('https://notexample.com', DOMAINS))
  t.false(isUrlOnDomains('https://example.com.evil.com', DOMAINS))
  t.false(isUrlOnDomains('https://example.co', DOMAINS))
  t.false(isUrlOnDomains('https://example.xyz', DOMAINS))
  t.false(isUrlOnDomains('https://evil.com/?u=https://example.com', DOMAINS))
  t.false(isUrlOnDomains('https://evil.com/example.com', DOMAINS))
})

test('does not match a public suffix shared with a domain', t => {
  t.true(isUrlOnDomains('https://www.amazon.com.be', ['amazon.com.be']))
  t.false(isUrlOnDomains('https://com.be', ['amazon.com.be']))
  t.false(isUrlOnDomains('https://other.com.be', ['amazon.com.be']))
})

test('returns false for input without a hostname', t => {
  t.false(isUrlOnDomains('not a url', DOMAINS))
  t.false(isUrlOnDomains('', DOMAINS))
  t.false(isUrlOnDomains('file:///example.com', DOMAINS))
  t.false(isUrlOnDomains(undefined, DOMAINS))
  t.false(isUrlOnDomains(null, DOMAINS))
  t.false(isUrlOnDomains(42, DOMAINS))
  t.false(isUrlOnDomains({}, DOMAINS))
})

test('returns false for an empty domain list', t => {
  t.false(isUrlOnDomains('https://example.com', []))
})

test('does not grow the parseUrl cache', t => {
  const { parseUrl } = require('..')
  const before = parseUrl.cache.size
  isUrlOnDomains('https://www.youtube.com/watch?v=cache', ['youtube.com'])
  t.is(parseUrl.cache.size, before)
})
