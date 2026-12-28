'use strict'

const cheerio = require('cheerio')
const test = require('ava').default

const { defaultGetIframe, findRule, mediaRules, withIframe } = require('..')

const url = 'https://example.com'

const scrape = (html, rules) =>
  findRule(rules, { htmlDom: cheerio.load(html), url }, 'video')

const contentRule = ({ htmlDom: $ }) =>
  $('meta[property="og:video"]').attr('content')

test('page rules win before any iframe is fetched', async t => {
  const rules = withIframe(
    [contentRule],
    () => t.fail('getIframe should not be called'),
    'video'
  )

  t.is(
    await scrape('<meta property="og:video" content="/page.mp4">', rules),
    '/page.mp4'
  )
})

test('probes every iframe until one yields a value', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load(
        src.endsWith('/second')
          ? '<meta property="og:video" content="/found.mp4">'
          : ''
      )
    },
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="/first"></iframe><iframe src="/second"></iframe>',
      rules
    ),
    '/found.mp4'
  )
  t.deepEqual(probed, [`${url}/first`, `${url}/second`])
})

test('a duplicated iframe src is probed once', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load('')
    },
    'video'
  )

  t.is(
    await scrape(
      `<iframe src="/dup"></iframe><iframe src="${url}/dup"></iframe>`,
      rules
    ),
    undefined
  )
  t.deepEqual(probed, [`${url}/dup`])
})

test('a throwing getIframe skips that src', async t => {
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      if (src.endsWith('/boom')) throw new Error('boom')
      return cheerio.load('<meta property="og:video" content="/found.mp4">')
    },
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="/boom"></iframe><iframe src="/ok"></iframe>',
      rules
    ),
    '/found.mp4'
  )
})

test('falls back to twitter:player when no iframe yields a value', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load(
        src.endsWith('/player')
          ? '<meta property="og:video" content="/found.mp4">'
          : ''
      )
    },
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="/empty"></iframe><meta name="twitter:player" content="/player">',
      rules
    ),
    '/found.mp4'
  )
  t.deepEqual(probed, [`${url}/empty`, `${url}/player`])
})

test('a twitter:player already probed as an iframe is skipped', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load('')
    },
    'video'
  )

  t.is(
    await scrape(
      `<iframe src="/player"></iframe><meta name="twitter:player" content="${url}/player">`,
      rules
    ),
    undefined
  )
  t.deepEqual(probed, [`${url}/player`])
})

test('a twitter:player value is normalized before it is probed', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load('')
    },
    'video'
  )

  await scrape(
    '<meta name="twitter:player" content="/player&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;">',
    rules
  )

  t.is(probed.length, 1)
  t.true(probed[0].startsWith(`${url}/player`))
  t.false(/["<>]/.test(probed[0]), probed[0])
})

const NON_WEB_PLAYER_URLS = [
  'file:///etc/hosts',
  'data:text/html,<p>player</p>',
  'javascript:alert(1)',
  'vbscript:msgbox(1)',
  'about:blank',
  'blob:https://example.com/1',
  'mailto:hello@example.com'
]

for (const playerUrl of NON_WEB_PLAYER_URLS) {
  test(`a twitter:player that is not a web url is never probed: ${playerUrl}`, async t => {
    const rules = withIframe(
      [contentRule],
      () => t.fail('getIframe should not be called'),
      'video'
    )

    t.is(
      await scrape(
        `<meta name="twitter:player" content='${playerUrl}'>`,
        rules
      ),
      undefined
    )
  })
}

test('an http twitter:player is probed', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load('')
    },
    'video'
  )

  await scrape(
    '<meta name="twitter:player" content="http://player.example.com/e/1">',
    rules
  )

  t.deepEqual(probed, ['http://player.example.com/e/1'])
})

test('defaultGetIframe sets src as an attribute, never as markup', async t => {
  const src = 'data:text/html,ok"><script>document.title="injected"</script>'
  const loaded = []
  const $ = cheerio.load('')
  const load = $.load
  $.load = (...args) => {
    const $loaded = load(...args)
    loaded.push($loaded)
    return $loaded
  }

  await defaultGetIframe(url, $, { src })

  const [$iframe] = loaded
  t.is($iframe('script').length, 0)
  t.is($iframe('iframe').length, 1)
  t.is($iframe('iframe').attr('src'), src)
})

test('no iframe and no twitter:player yields nothing', async t => {
  const rules = withIframe(
    [contentRule],
    () => t.fail('getIframe should not be called'),
    'video'
  )

  t.is(await scrape('<p>nothing here</p>', rules), undefined)
})

test('validate rejects the candidate behind an iframe', async t => {
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) =>
      cheerio.load(
        `<meta property="og:video" content="${
          src.endsWith('/hostile') ? '/hostile.mp4' : '/safe.mp4'
        }">`
      ),
    'video'
  )

  t.is(
    await findRule(
      rules,
      {
        htmlDom: cheerio.load(
          '<iframe src="/hostile"></iframe><iframe src="/safe"></iframe>'
        ),
        url,
        validate: value => !value.endsWith('/hostile.mp4')
      },
      'video'
    ),
    '/safe.mp4'
  )
})

test('stops probing at the first iframe that yields a value', async t => {
  const probed = []
  const rules = withIframe(
    [contentRule],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load('<meta property="og:video" content="/found.mp4">')
    },
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="/ok"></iframe><iframe src="/skip"></iframe>',
      rules
    ),
    '/found.mp4'
  )
  t.deepEqual(probed, [`${url}/ok`])
})

test('an iframe src that is neither http nor a path is never probed', async t => {
  const rules = withIframe(
    [contentRule],
    () => t.fail('getIframe should not be called'),
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="about:blank"></iframe><iframe src="javascript:void(0)"></iframe><iframe src="data:text/html,x"></iframe><iframe src="relative/path"></iframe>',
      rules
    ),
    undefined
  )
})

test('a non-http media url behind an iframe yields nothing', async t => {
  for (const kind of ['audio', 'video']) {
    const rules = withIframe(
      mediaRules(kind),
      async () =>
        cheerio.load(
          `<meta property="og:${kind}" content="tg://join?invite=n3gS0R7pjFJhMWM0">`
        ),
      kind
    )
    t.is(await scrape('<iframe src="/player"></iframe>', rules), undefined)
  }
})

test('an iframe whose rules end on an empty value does not stop probing', async t => {
  const probed = []
  const rules = withIframe(
    [({ htmlDom: $ }) => $('meta[property="og:video"]').attr('content') ?? ''],
    async (_url, _$, src) => {
      probed.push(src)
      return cheerio.load(
        src.endsWith('/ok')
          ? '<meta property="og:video" content="/found.mp4">'
          : ''
      )
    },
    'video'
  )

  t.is(
    await scrape(
      '<iframe src="/empty"></iframe><iframe src="/ok"></iframe>',
      rules
    ),
    '/found.mp4'
  )
  t.deepEqual(probed, [`${url}/empty`, `${url}/ok`])
})

test('probing an iframe searches its meta tags once', async t => {
  const searches = []
  const rules = withIframe(
    mediaRules('video'),
    async () =>
      new Proxy(
        cheerio.load(
          '<meta name="twitter:player:stream" content="https://example.com/clip.mp4">'
        ),
        {
          apply (target, thisArg, args) {
            if (typeof args[0] === 'string') searches.push(args[0])
            return Reflect.apply(target, thisArg, args)
          }
        }
      ),
    'video'
  )

  t.is(
    await scrape('<iframe src="/player"></iframe>', rules),
    'https://example.com/clip.mp4'
  )
  t.deepEqual(searches, ['meta'])
})
