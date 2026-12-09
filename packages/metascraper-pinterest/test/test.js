'use strict'

const test = require('ava').default

const { test: validator } = require('..')

const PINTEREST_HOSTS = [
  'pin.it',
  'pinterest.at',
  'pinterest.be',
  'pinterest.ca',
  'pinterest.ch',
  'pinterest.cl',
  'pinterest.co',
  'pinterest.co.in',
  'pinterest.co.kr',
  'pinterest.co.nz',
  'pinterest.co.uk',
  'pinterest.com',
  'pinterest.com.au',
  'pinterest.com.ec',
  'pinterest.com.mx',
  'pinterest.com.pe',
  'pinterest.de',
  'pinterest.dk',
  'pinterest.es',
  'pinterest.fr',
  'pinterest.hu',
  'pinterest.id',
  'pinterest.ie',
  'pinterest.in',
  'pinterest.it',
  'pinterest.jp',
  'pinterest.kr',
  'pinterest.mx',
  'pinterest.nl',
  'pinterest.nz',
  'pinterest.pe',
  'pinterest.ph',
  'pinterest.pt',
  'pinterest.ru',
  'pinterest.se',
  'pinterest.th',
  'pinterest.tw',
  'pinterest.uk',
  'pinterest.vn'
]

test('true', t => {
  t.true(validator('https://www.pinterest.com/ballerbig681/'))
  t.true(validator('https://pinterest.com/ballerbig681/'))
  t.true(validator('https://www.pinterest.co.uk/ballerbig681/'))
  t.true(validator('https://de.pinterest.com/ballerbig681/'))
  t.true(validator('https://www.pinterest.de/ballerbig681/'))
  t.true(validator('https://www.pinterest.com.mx/ballerbig681/'))
  t.true(validator('https://pin.it/4xJbdTL1Q'))
})

test('every Pinterest host', t => {
  for (const host of PINTEREST_HOSTS) {
    t.true(validator(`https://${host}/ballerbig681/`), host)
    t.true(validator(`https://www.${host}/ballerbig681/`), `www.${host}`)
  }
})

test('false', t => {
  t.false(validator('https://example.com/ballerbig681/'))
  t.false(validator('https://pinterest.evil.com/ballerbig681/'))
  t.false(validator('https://notpinterest.com/ballerbig681/'))
  t.false(validator('https://pinterest.top/ballerbig681/'))
  t.false(validator('https://www.pinterest.fi/ballerbig681/'))
  t.false(validator('https://pinterest.attacker/ballerbig681/'))
  t.false(validator('https://pinterest.com.evil.com/ballerbig681/'))
  t.false(validator('https://i.pinimg.com/originals/ab/cd/ef.jpg'))
})
