'use strict'

const { iso6393To1 } = require('iso-639-3/iso6393-to-1.js')
const { iso6393To2B } = require('iso-639-3/iso6393-to-2b.js')
const cheerio = require('cheerio')

const test = require('ava').default

const {
  $jsonld,
  audio,
  author,
  date,
  description,
  extension,
  getUrls,
  image,
  isAudioExtension,
  isMime,
  isPdfUrl,
  isVideoExtension,
  lang,
  normalizeUrl,
  protocol,
  url,
  video
} = require('../src')
const { absoluteUrl } = require('../src/url')
const { isAudioUrl, isImageUrl, isVideoUrl } = require('../src/media')
const { isAuthor } = require('../src/text')

test('.getUrls', t => {
  t.deepEqual(getUrls(undefined), [])
  t.deepEqual(getUrls(null), [])
  t.deepEqual(getUrls(''), [])
  t.deepEqual(
    getUrls(
      'engineering ▲ @vercel; founder of https://t.co/4PQvCsVNsA https://t.co/fpiHwbEPBv https://t.co/IG8Qq0IDKi https://t.co/gblDRx1P9D https://t.co/SmoZi3hAhb https://t.co/Y0Uk1XU3Eu https://t.co/PAq3eTEhmI'
    ),
    [
      'https://t.co/4PQvCsVNsA',
      'https://t.co/fpiHwbEPBv',
      'https://t.co/IG8Qq0IDKi',
      'https://t.co/gblDRx1P9D',
      'https://t.co/SmoZi3hAhb',
      'https://t.co/Y0Uk1XU3Eu',
      'https://t.co/PAq3eTEhmI'
    ]
  )
})

test('.protocol', t => {
  t.is(protocol('http://example.com'), 'http')
  t.is(protocol('HTTPS://Example.com'), 'https')
  t.is(protocol('mailto:user@example.com'), 'mailto')
  t.is(protocol('MAILTO:user@example.com'), 'mailto')
  t.is(protocol('tel:+34123456789'), 'tel')
  t.is(protocol('javascript:alert(1)'), 'javascript')
  t.is(protocol('data:text/plain,hello'), 'data')
  t.is(protocol('ftp://example.com/file.txt'), 'ftp')
  t.is(protocol('file:///etc/passwd'), 'file')
  t.is(protocol('urn:isbn:0451450523'), 'urn')
  t.is(protocol('blob:https://example.com/uuid'), 'blob')

  t.is(protocol('/path/to/page'), '')
  t.is(protocol('page.html'), '')
  t.is(protocol('../up'), '')
  t.is(protocol('//example.com/path'), '')
  t.is(protocol('#fragment'), '')
  t.is(protocol(''), '')

  /* the declared scheme is read, even when the rest is not a URL */
  t.is(protocol('example.com:8080/path'), 'example.com')
  t.is(protocol('http://'), 'http')
  t.is(protocol('http://['), 'http')
  t.is(protocol('foo://['), 'foo')

  /* whitespace and tabs are stripped before the scheme is read */
  t.is(protocol('  mailto:user@example.com'), 'mailto')
  t.is(protocol('\tmailto:user@example.com'), 'mailto')
  t.is(protocol('mai\tlto:user@example.com'), 'mailto')
  t.is(protocol('ht\ntp://example.com'), 'http')

  t.is(protocol('1http://example.com'), '')
  t.is(protocol('+http://example.com'), '')

  t.is(protocol(undefined), '')
  t.is(protocol(null), '')
  t.is(protocol(0), '')
})

test('.normalizeUrl', t => {
  t.is(normalizeUrl('https://example.com', 'javascript:false'), undefined)
  t.is(
    normalizeUrl(
      'https://wbez-rss.streamguys1.com/player/player21011316001810372.html'
    ),
    'https://wbez-rss.streamguys1.com/player/player21011316001810372.html'
  )
  t.is(
    normalizeUrl(
      'https://bfi.uchicago.edu/podcast/the-big-tech-threat/',
      '//wbez-rss.streamguys1.com/player/player21011316001810372.html'
    ),
    'https://wbez-rss.streamguys1.com/player/player21011316001810372.html'
  )
  t.is(normalizeUrl('https://example.com/'), 'https://example.com/')
  t.is(normalizeUrl('https://example.com'), 'https://example.com/')
  t.is(
    normalizeUrl('https://www.example.com', 'https://www.example.com/foo'),
    'https://www.example.com/foo'
  )
  t.is(
    normalizeUrl('https://www.example.com', '/foo'),
    'https://www.example.com/foo'
  )
  t.is(
    normalizeUrl('https://www.example.com', 'file.html'),
    'https://www.example.com/file.html'
  )
  t.is(
    normalizeUrl(
      'https://www.example.com',
      'data:text/html;base64,PGh0bWw+SGVsbG8sIHdvcmxkITwvaHRtbD4='
    ),
    'data:text/html;base64,PGh0bWw+SGVsbG8sIHdvcmxkITwvaHRtbD4='
  )
  t.is(
    normalizeUrl(
      'https://www.example.com',
      "javascript:alert('Hello, world!');"
    ),
    undefined
  )
  t.is(normalizeUrl('https://www.example.com', 'javascript:void(0)'), undefined)
  t.is(
    normalizeUrl(
      'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
    ),
    'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
  )
  t.is(
    normalizeUrl(
      'https://legacylis.virginia.gov/',
      '/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
    ),
    'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
  )
  t.is(
    normalizeUrl('https://example.com/?q=hello+world'),
    'https://example.com/?q=hello+world'
  )
  t.is(
    normalizeUrl('https://example.com/?q=hello%20world'),
    'https://example.com/?q=hello%20world'
  )
})

test('.author', t => {
  t.is(author('By Kiko Beats'), 'Kiko Beats')
  t.is(author('Byrne Hobart'), 'Byrne Hobart')
})

test('.url', t => {
  t.is(url(), undefined)
  t.is(url(null), undefined)
  t.is(url(''), undefined)
  t.is(url('', { url: 'https://kikobeats.com/' }), undefined)
  t.is(url('paco'), undefined)
  t.is(url(NaN, { url: 'https://kikobeats.com' }), undefined)
  t.is(url('http://<foo>', { url: 'https://kikobeats.com' }), undefined)

  t.is(
    url('undefined', { url: 'https://www.youtube.com/watch?v=I288dBE7FU4' }),
    undefined
  )
  t.is(url(' null ', { url: 'https://example.com/' }), undefined)
  t.is(image('undefined', { url: 'https://example.com/' }), undefined)
  t.is(url('\u0000undefined', { url: 'https://example.com/' }), undefined)
  t.is(url('null\u0001', { url: 'https://example.com/' }), undefined)
  t.is(url('unde\tfined', { url: 'https://example.com/' }), undefined)
  t.is(url('nu\r\nll', { url: 'https://example.com/' }), undefined)
  t.is(
    url('unde fined', { url: 'https://example.com/' }),
    'https://example.com/unde%20fined'
  )
  t.is(normalizeUrl('https://example.com/', 'undefined'), undefined)
  t.is(normalizeUrl('https://example.com/'), 'https://example.com/')
  t.is(
    url('undefined/', { url: 'https://example.com/' }),
    'https://example.com/undefined/'
  )
  t.is(
    url('/docs/undefined', { url: 'https://example.com/' }),
    'https://example.com/docs/undefined'
  )

  t.is(url('javascript:alert(1)', { url: 'https://example.com/' }), undefined)
  t.is(url('JavaScript:alert(1)', { url: 'https://example.com/' }), undefined)
  t.is(url(' javascript:alert(1)', { url: 'https://example.com/' }), undefined)
  t.is(
    url('\u0001javascript:alert(1)', { url: 'https://example.com/' }),
    undefined
  )
  t.is(url('java\tscript:alert(1)', { url: 'https://example.com/' }), undefined)
  t.is(url('javascript:alert(1)'), undefined)
  t.is(image('javascript:alert(1)', { url: 'https://example.com/' }), undefined)
  t.is(
    url('javascripts/app.js', { url: 'https://example.com/' }),
    'https://example.com/javascripts/app.js'
  )
  t.is(
    url('/javascript:alert(1)', { url: 'https://example.com/' }),
    'https://example.com/javascript:alert(1)'
  )

  t.is(
    url('data:::/img/appstore.svg', { url: 'https://kikobeats.com/' }),
    undefined
  )
  t.is(
    url('blog', { url: 'https://kikobeats.com/' }),
    'https://kikobeats.com/blog'
  )
  t.is(
    url(
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    ),
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  )
  t.is(
    url(
      'data:image/gif;base64, R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    ),
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  )
  t.is(
    url(
      'data:image/gif;base64,\nR0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    ),
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  )
  t.is(
    url(
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      {
        url: 'https://kikobeats.com/'
      }
    ),
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  )
  t.is(url('data:text/plain,hello,world'), 'data:text/plain,hello,world')
  t.is(
    url('data:image/svg+xml,%3Csvg%3E%3Ctext%3Ea,b%3C/text%3E%3C/svg%3E'),
    'data:image/svg+xml,%3Csvg%3E%3Ctext%3Ea,b%3C/text%3E%3C/svg%3E'
  )
  t.is(
    url('data:text/plain,hello world, bye'),
    'data:text/plain,hello%20world,%20bye'
  )
  t.is(
    url('data:text/plain, hello\n\tworld \n'),
    'data:text/plain,%20helloworld'
  )
  t.is(
    url('data:text/plain;charset=utf-8;BASE64,aGVs bG8='),
    'data:text/plain;charset=utf-8;BASE64,aGVsbG8='
  )
  t.is(url('data:text/plain,a\u00a0'), 'data:text/plain,a%C2%A0')
  t.is(url('data:text/plain,a\u0001 '), 'data:text/plain,a')
  t.is(url('data:text/plain, \u0001'), 'data:text/plain,')
  t.is(url('data:;base64,aGk=\u0001'), 'data:;base64,aGk=')
  t.is(url('data:base64,a b'), 'data:base64,a%20b')
  t.is(
    url('magnet:?xt=urn:btih:c12fe1c06bba254a9dc9f519b335aa7c1367a88a', {
      url: 'https://kikobeats.com/'
    }),
    'magnet:?xt=urn:btih:c12fe1c06bba254a9dc9f519b335aa7c1367a88a'
  )
  t.is(
    url(
      'http://cdn2.cloudpro.co.uk/sites/cloudprod7/files/4/29//handshake_0.jpg',
      {
        url: 'http://www.cloudpro.co.uk/go/6024'
      }
    ),
    'http://cdn2.cloudpro.co.uk/sites/cloudprod7/files/4/29/handshake_0.jpg'
  )
  t.is(
    url(
      'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
    ),
    'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
  )
  t.is(
    url('/cgi-bin/legp604.exe?241+ful+HB1288+pdf', {
      url: 'https://legacylis.virginia.gov/'
    }),
    'https://legacylis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB1288+pdf'
  )
})

test('.url keeps an apostrophe in the resolved URL', t => {
  t.is(
    url('thumbs/DSCF0203.jpg', {
      url: "https://espagne.seville.af24.fr/L'alcazar/Palais%20du%20Roi%20Pedro/index.html"
    }),
    "https://espagne.seville.af24.fr/L'alcazar/Palais%20du%20Roi%20Pedro/thumbs/DSCF0203.jpg"
  )
  t.is(
    url("image.jpg#it's", { url: 'https://example.com/' }),
    "https://example.com/image.jpg#it's"
  )
  t.is(
    url('image.jpg', { url: 'https://example.com/it%27s/index.html' }),
    "https://example.com/it's/image.jpg"
  )
  t.is(
    url("https://example.com/a//it's", { url: 'https://example.com/' }),
    "https://example.com/a/it's"
  )
})

test('.absoluteUrl', t => {
  t.is(
    absoluteUrl(
      'https://kikobeats.com/',
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    ),
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  )
  t.is(absoluteUrl('https://kikobeats.com/', ''), 'https://kikobeats.com/')
  t.is(absoluteUrl('https://kikobeats.com/', null), 'https://kikobeats.com/')
  t.is(
    absoluteUrl('https://kikobeats.com/', undefined),
    'https://kikobeats.com/'
  )
  t.is(
    absoluteUrl('https://kikobeats.com/', 'blog'),
    'https://kikobeats.com/blog'
  )
  t.is(
    absoluteUrl('https://kikobeats.com', '/blog'),
    'https://kikobeats.com/blog'
  )
  t.is(
    absoluteUrl('https://kikobeats.com/', '/blog'),
    'https://kikobeats.com/blog'
  )
  t.is(
    absoluteUrl('http://kikobeats.com/', '/blog'),
    'http://kikobeats.com/blog'
  )
})

test('.extension', t => {
  t.is(extension('.mp4'), 'mp4')
  t.is(extension('.mp4#t=0'), 'mp4')
  t.is(extension('.mp4?foo=bar'), 'mp4')
  t.is(extension('.mp4?foo=bar#t=0'), 'mp4')
})

test('.isMime', t => {
  t.true(isMime('image/jpeg', 'image'))
  t.true(isMime('image/png', 'image'))
  t.true(isMime('image/gif', 'image'))
  t.true(isMime('video/mp4', 'video'))
  t.true(isMime('audio/x-aac', 'audio'))
  t.true(isMime('audio/x-wav', 'audio'))
  t.true(isMime('audio/mp3', 'audio'))
})

test('.audio', t => {
  t.is(
    audio(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16',
      { type: 'audio/wav' }
    ),
    'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
  )
  t.is(
    audio(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16',
      { type: 'audio/wav' }
    ),
    'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
  )
  t.is(
    audio(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
    ),
    undefined
  )
})

test('.video', t => {
  t.is(
    video(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16',
      { type: 'video/mp4' }
    ),
    'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
  )
  t.is(
    video(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16',
      { type: 'video/mpeg' }
    ),
    'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
  )
  t.is(
    video(
      'https://app.croct.dev/assets/workspace/customer-assets/9d97037d-64a2-4c25-b443-bfc2972f3c9e/a0442e2b-a384-4f2b-b443-9f34c2215e16'
    ),
    undefined
  )
})

test('.isVideoUrl', t => {
  t.false(isVideoUrl('demo.mp4'))
  t.false(isVideoUrl('/demo.mp4'))
  t.true(isVideoUrl('https://microlink.io/demo.mp4'))
})

test('.image', t => {
  t.is(image('https://microlink.io/demo.png'), 'https://microlink.io/demo.png')
  t.is(image('/demo.png'), undefined)
  t.is(
    image('/demo.png', { url: 'https://microlink.io' }),
    'https://microlink.io/demo.png'
  )
  t.is(image('https://microlink.io/demo.mp4'), undefined)
  t.is(image('https://microlink.io/demo.mp3'), undefined)
  t.is(
    image({ '@id': 'https://www.milanocittastato.it/#/schema/logo/image/' }),
    undefined
  )
  t.is(image('data:,'), undefined)
})

test('.image rejects media urls the url regex does not recognize', t => {
  const longPath = 'x'.repeat(3000)
  t.is(image(`https://a.b/${longPath}.mp4`), undefined)
  t.is(image(`https://a.b/${longPath}.mp3`), undefined)
  t.is(image('https://xn--bcher-kva.example/v.mp4'), undefined)
  t.is(image('https://[::1]/v.webm'), undefined)
  t.is(image(`https://a.b/${longPath}.jpg`), `https://a.b/${longPath}.jpg`)
})

test('.image keeps an image data uri whose payload ends like a media file', t => {
  const value =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kg/mp4'
  t.is(image(value), value)
})

test('.isImageUrl', t => {
  t.false(isVideoUrl('demo.png'))
  t.false(isVideoUrl('/demo.png'))
  t.true(isImageUrl('https://microlink.io/demo.png'))
  t.true(isImageUrl('https://microlink.io/demo.jpg'))
  t.true(isImageUrl('https://microlink.io/demo.jpeg'))
  t.true(isImageUrl('https://microlink.io/demo.gif'))
})

test('.isAudioUrl', t => {
  t.false(isAudioUrl('demo.mp3'))
  t.false(isAudioUrl('/demo.mp3'))
  t.true(isAudioUrl('https://microlink.io/demo.mp3'))
  t.true(isAudioUrl('https://microlink.io/demo.wav'))
  t.true(isAudioUrl('https://microlink.io/demo.aac'))
  t.true(isAudioUrl('https://microlink.io/demo.wav'))
  t.true(isAudioUrl('https://microlink.io/demo.m4a'))
})

test('.isPdfUrl', t => {
  t.false(isAudioUrl('demo.pdf'))
  t.false(isPdfUrl('/demo.pdf'))
  t.true(isPdfUrl('https://microlink.io/demo.pdf'))
})

test('.isAuthor', t => {
  t.false(isAuthor(''))
  t.true(isAuthor('Kiko'))
  t.false(isAuthor('https://metascraper.org'))
})

test('.isVideoExtension', t => {
  t.true(isVideoExtension('https://microlink.io/demo.mp4'))
  t.true(isVideoExtension('demo.mp4'))
})

test('.isAudioExtension', t => {
  t.true(isAudioExtension('https://microlink.io/demo.mp3'))
  t.true(isAudioExtension('demo.mp3'))
  t.true(isAudioExtension('demo.wav'))
  t.true(isAudioExtension('demo.aac'))
  t.true(isAudioExtension('demo.wav'))
  t.true(isAudioExtension('demo.m4a'))
})

test('.description', t => {
  t.is(
    description(
      'Let me tell you the story of two investors, neither of whom knew each other, but whose paths crossed in an interesting way. Grace Groner was orphaned at age 12. She never married. She never had kids. She never drove a car. She lived most of her life alone in a one-bedroom house and worked her whole career as a secretary. She was, by all accounts, a lovely lady. But she lived a humble and quiet life. That made the $7 million she left to charity after her death in 2010 at age 100 all the more confusing. People who knew her asked: Where did Grace get all that money? But there was no secret. There was no inheritance. Grace took humble savings from a meager salary and enjoyed eighty years of hands-off compounding in the stock market. That was it. Weeks after Grace died, an unrelated investing story hit the news. Richard Fuscone, former vice chairman of Merrill Lynch’s Latin America division, declared personal bankruptcy, fighting off foreclosure on two homes, one of which was nearly 20,000 square feet and had a $66,000 a month mortgage. Fuscone was the opposite of Grace Groner; educated at Harvard and University of Chicago, he became so successful in the investment industry that he retired in his 40s to “pursue personal and charitable interests.” But heavy borrowing and illiquid investments did him in. The same year Grace Goner left a veritable fortune to charity, Richard stood before a bankruptcy judge and declared: “I have been devastated by the financial crisis … The only source of liquidity is whatever my wife is able to sell in terms of personal furnishings.” The purpose of these stories is not to say you should be like Grace and avoid being like Richard. It’s to point out that there is no other field where these stories are even possible. In what other field does someone with no education, no relevant experience, no resources, and no connections vastly outperform someone with the best education, the most relevant experiences, the best resources and the best connections? There will never be a story of a Grace Groner performing heart surgery better than a Harvard-trained cardiologist. Or building a faster chip than Apple’s engineers. Unthinkable. But these stories happen in investing. That’s because investing is not the study of finance. It’s the study of how people behave with money. And behavior is hard to teach, even to really smart people. You can’t sum up behavior with formulas to memorize or spreadsheet models to follow. Behavior is inborn, varies by person, is hard to measure, changes over time, and people are prone to deny its existence, especially when describing themselves. Grace and Richard show that managing money isn’t necessarily about what you know; it’s how you behave. But that’s not how finance is typically taught or discussed. The finance industry talks too much about what to do, and not enough about what happens in your head when you try to do it. This report describes 20 flaws, biases, and causes of bad behavior I’ve seen pop up often when people deal with money. 1. Earned success and deserved failure fallacy: A tendency to underestimate the role of luck and risk, and a failure to recognize that luck and risk are different sides of the same coin. I like to ask people, “What do you want to know about investing that we can’t know?” It’s not a practical question. So few people ask it. But it forces anyone you ask to think about what they intuitively think is true but don’t spend much time trying to answer because it’s futile. Years ago I asked economist Robert Shiller the question. He answered, “The exact role of luck in successful outcomes.” I love that, because no one thinks luck doesn’t play a role in financial success. But since it’s hard to quantify luck, and rude to suggest people’s success is owed to luck, the default stance is often to implicitly ignore luck as a factor. If I say, “There are a billion investors in the world. By sheer chance, would you expect 100 of them to become billionaires predominately off luck?” You would reply, “Of course.” But then if I ask you to name those investors – to their face – you will back down. That’s the problem. The same goes for failure. Did failed businesses not try hard enough? Were bad investments not thought through well enough?',
      { truncateLength: 300 }
    ),
    'Let me tell you the story of two investors, neither of whom knew each other, but whose paths crossed in an interesting way. Grace Groner was orphaned at age 12. She never married. She never had kids. She never drove a car. She lived most of her life alone in a one-bedroom house and worked her whole…'
  )

  t.is(
    description(
      'He talks about the ocean and his favorite animal the cowrie...'
    ),
    'He talks about the ocean and his favorite animal the cowrie…'
  )
  t.is(
    description(
      'He talks about the ocean and his favorite animal the cowrie..'
    ),
    'He talks about the ocean and his favorite animal the cowrie…'
  )
  t.is(
    description(
      'He talks about the ocean and his favorite animal the cowrie ...'
    ),
    'He talks about the ocean and his favorite animal the cowrie…'
  )

  t.is(description('LONDON - Breaking news here'), 'Breaking news here')
  t.is(description('NEW YORK - Breaking news here'), 'Breaking news here')
  t.is(description('PARIS — Breaking news here'), 'Breaking news here')
  t.is(description('BERLIN – Breaking news here'), 'Breaking news here')
  t.is(
    description('   NEW   YORK   -   Breaking news here'),
    'Breaking news here'
  )
  t.is(description('NEW\t\nYORK\t-\nBreaking news here'), 'Breaking news here')
  t.is(description('   - Breaking news here'), 'Breaking news here')
  t.is(description(' - Breaking news here'), '- Breaking news here')
  t.is(
    description('London - Breaking news here'),
    'London - Breaking news here'
  )
  t.is(description('LONDON -Breaking news here'), 'LONDON -Breaking news here')
  t.is(description('     '), '')
  t.is(description('     hello world'), 'hello world')
  t.is(description('\t\n  hello\t\nworld  '), 'hello world')
})

test('.$jsonld', t => {
  {
    const $ = cheerio.load(`
      <script type="application/ld+json">{ "offers": { "price": 119.99 }}</script>
      <script type="application/ld+json">{ "offers": { "price": "" }}</script>
      `)
    const value = $jsonld('offers.price')($)
    t.is(value, 119.99)
  }
  {
    const $ = cheerio.load('<script type="application/ld+json">{{</script>')
    const value = $jsonld('offers.price')($)
    t.is(value, undefined)
  }
  {
    const $ =
      cheerio.load(`<script type="application/ld+json">{"@context":"https://schema.org","mainEntity":{"description":"This is an example

🌐 of a multiline description
📬 to see how it is parsed
📧 and how it is decoded"}}</script>`)
    const value = $jsonld('mainEntity.description')($)
    t.is(
      value,
      'This is an example\n\n🌐 of a multiline description\n📬 to see how it is parsed\n📧 and how it is decoded'
    )
  }
})

test('.lang', t => {
  t.is(lang(undefined), undefined)
  t.is(lang(NaN), undefined)
  t.is(lang(null), undefined)
  t.is(lang({}), undefined)
  t.is(lang(123), undefined)
  t.is(lang('es'), 'es')
  t.is(lang(' en'), 'en')
  t.is(lang('en '), 'en')
  t.is(lang(' spa '), 'es')
  t.is(lang('\ten\n'), 'en')
  t.is(lang('   '), undefined)
  t.is(lang('ES'), 'es')
  t.is(lang('en-US'), 'en')
  t.is(lang('en_GB'), 'en')
  t.is(lang('en_US'), 'en')
  t.is(lang('spa'), 'es')
  t.is(lang('spa-ES'), 'es')
  t.is(lang('spa_ES'), 'es')
  t.is(lang('swe-SE'), 'sv')
  t.is(lang('est-EE'), 'et')
  t.is(lang('fil'), undefined)
  t.is(lang('fil-PH'), undefined)
  t.is(lang('română'), 'ro')
  t.is(lang('amárico'.normalize('NFD')), 'am')
})

test('.lang reads every ISO 639-2/B code that has a two-letter code', t => {
  for (const [code, bibliographic] of Object.entries(iso6393To2B)) {
    const expected = iso6393To1[code]
    if (!expected) continue
    t.is(lang(bibliographic), expected, bibliographic)
    t.is(lang(`${bibliographic}-XX`), expected, `${bibliographic}-XX`)
  }
})

const withNow = (now, fn) => {
  const RealDate = global.Date
  global.Date = class extends RealDate {
    constructor (...args) {
      super(...(args.length ? args : [now]))
    }
  }
  try {
    return fn()
  } finally {
    global.Date = RealDate
  }
}

test('.date resolves a date without a year to the one closest to now', t => {
  const dateAt = now => withNow(now, () => date('Jun 20'))
  t.is(dateAt('2026-12-18T00:00:00.000Z'), '2026-06-20T12:00:00.000Z')
  t.is(dateAt('2026-12-22T00:00:00.000Z'), '2027-06-20T12:00:00.000Z')
  t.is(dateAt('2027-01-01T00:00:00.000Z'), '2027-06-20T12:00:00.000Z')
})

test('.date', t => {
  t.is(date(''), undefined)
  t.is(date(), undefined)
  t.is(date(undefined), undefined)
  t.is(date(null), undefined)
  t.is(date('null'), undefined)
  t.is(date('Jun 20 2018'), '2018-06-20T12:00:00.000Z')
  t.is(date('Jun 2018'), '2018-06-01T12:00:00.000Z')
  t.is(date(2010), '2010-01-01T00:00:00.000Z')
  t.is(date(1594767608), '2020-07-14T23:00:08.000Z')
  t.is(date(1594767608 * 1000), '2020-07-14T23:00:08.000Z')
  t.is(date(1594767608 * 1000000), '2020-07-14T23:00:08.000Z')
  t.is(date(1594767608 * 1000000000), '2020-07-14T23:00:08.000Z')
  t.is(date(-1594767608), '1919-06-20T00:59:52.000Z')
  t.is(date(-1594767608 * 1000), '1919-06-20T00:59:52.000Z')
  t.is(date(-1594767608 * 1000000), '1919-06-20T00:59:52.000Z')
  t.is(date(-1594767608 * 1000000000), '1919-06-20T00:59:52.000Z')
  t.is(date('11 juil. 2019'), undefined)
  // lines longer than one chrono window are read in overlapping windows
  t.is(date('x '.repeat(10000) + 'Jun 20 2018'), '2018-06-20T12:00:00.000Z')
  t.is(
    date('x'.repeat(4090) + ' Jun 20 2018 ' + 'y '.repeat(3000)),
    '2018-06-20T12:00:00.000Z'
  )
  t.is(
    date('Jun 20 2018 ' + 'x '.repeat(10000) + 'Jun 2019'),
    '2018-06-20T12:00:00.000Z'
  )
  t.is(date('x '.repeat(10000)), undefined)
  // a window that starts mid-word must not see a word boundary there
  t.is(date('x'.repeat(4096) + 'Jun 20 2018' + ' y'.repeat(300)), undefined)
  t.is(
    date('x'.repeat(4095) + ' Jun 20 2018' + ' y'.repeat(300)),
    '2018-06-20T12:00:00.000Z'
  )
  t.is(date('x'.repeat(4064) + 'Jun 20 2018' + ' y'.repeat(300)), undefined)
  t.is(date('x'.repeat(4096) + '-3 days' + ' y'.repeat(300)), undefined)
  t.is(date('x'.repeat(4096) + '1/06/20/2018' + ' y'.repeat(300)), undefined)
  t.is(
    date('x'.repeat(4096) + '/06/20/2018' + ' y'.repeat(300)),
    '2018-06-20T12:00:00.000Z'
  )
  t.is(
    date(
      'x'.repeat(4064) +
        'September 20th, 2018 AD through June 21 2019' +
        ' y'.repeat(300)
    ),
    '2019-06-21T12:00:00.000Z'
  )
  // a date cut by the end of a window is read whole by the next window
  t.is(
    date(
      'x'.repeat(4096) +
        ' ' +
        'y'.repeat(249) +
        ' Jun 20 2018' +
        ' z'.repeat(300)
    ),
    '2018-06-20T12:00:00.000Z'
  )
  const now = new Date()
  t.is(date(now), now.toISOString())
})

test('.date reads a day written with a dot', t => {
  t.is(date('6. August 2009'), '2009-08-06T12:00:00.000Z')
  t.is(date('02. November 2021'), '2021-11-02T12:00:00.000Z')
  t.is(date('21. Jan 2022'), '2022-01-21T12:00:00.000Z')
  t.is(date('8. Nov. 2021'), '2021-11-08T12:00:00.000Z')
  t.is(date('5. November 2021, 10:39 Uhr'), '2021-11-05T10:39:00.000Z')
  t.is(date('Dienstag, 28. April 2020'), '2020-04-28T12:00:00.000Z')
  t.is(date('kl. 14:05 den 6. august 2019'), '2019-08-06T12:00:00.000Z')
  t.is(date('News\n6. August 2009'), '2009-08-06T12:00:00.000Z')
  t.is(date('x '.repeat(10000) + '6. August 2009'), '2009-08-06T12:00:00.000Z')
  t.is(date('Datum:6. August 2009'), '2009-08-06T12:00:00.000Z')
})

test('.date reads a day written with a dot and no year', t => {
  const dateAt = value => withNow('2026-12-25T08:00:00.000Z', () => date(value))
  t.is(dateAt('15. January'), '2027-01-15T12:00:00.000Z')
  t.is(dateAt('31. May'), '2027-05-31T12:00:00.000Z')
  t.is(dateAt('2. Jan'), '2027-01-02T12:00:00.000Z')
  t.is(dateAt('5. June, 10:39 Uhr'), '2027-06-05T10:39:00.000Z')
  t.is(dateAt('5. June 10:39'), '2027-06-05T10:39:00.000Z')
  t.is(dateAt('5. June 5pm'), '2027-06-05T17:00:00.000Z')
  t.is(dateAt('5. June 5 p.m.'), '2027-06-05T17:00:00.000Z')
  t.is(dateAt('14:05, 6. August'), '2026-08-06T14:05:00.000Z')
  t.is(dateAt('5. und 7. August'), '2026-08-05T12:00:00.000Z')
  t.is(dateAt('30. May und 2. June'), '2027-05-30T12:00:00.000Z')
  for (const word of ['at', 'by', 'from', 'in', 'on', 'um', 'kl', 'bis']) {
    const value = `5. May ${word} them`
    t.is(dateAt(value), '2027-05-05T12:00:00.000Z', value)
  }
})

test('.date reads a year of two digits after a day with a dot', t => {
  t.is(date('6. August 24'), '2024-08-06T12:00:00.000Z')
  t.is(date('6. August 09'), '2009-08-06T12:00:00.000Z')
  t.is(date('10. Jan. 24'), '2024-01-10T12:00:00.000Z')
  t.is(date('6. August 24, 10:39 Uhr'), '2024-08-06T10:39:00.000Z')
})

test('.date does not read a list number as a day', t => {
  t.is(date('2. May I ask'), undefined)
  t.is(date('2. may contain nuts'), undefined)
  t.is(date('Chapters 1. and 2. May contain nuts'), undefined)
  t.is(date('1. Jan van Eyck'), undefined)
  t.is(date('3. Mar Vista'), undefined)
  t.is(date('2. May I ask\n5. June 2019'), '2019-06-05T12:00:00.000Z')
  withNow('2026-12-25T08:00:00.000Z', () => {
    t.is(date('1. March 7'), '2027-03-07T12:00:00.000Z')
    t.is(date('1. March 7th'), '2027-03-07T12:00:00.000Z')
    t.is(date('1. March 7-9'), '2027-03-07T12:00:00.000Z')
    t.is(date('1. March 17th'), '2027-03-17T12:00:00.000Z')
    t.is(date('1. March 24-26'), '2027-03-24T12:00:00.000Z')
  })
  t.is(date('12. - 5 May 2019'), '2019-05-05T12:00:00.000Z')
  t.is(date('12. - 5th May 2019'), '2019-05-05T12:00:00.000Z')
  t.is(date('12. - Recap of 5. May 2019'), '2019-05-05T12:00:00.000Z')
  t.is(date('2. Marketing 2019'), undefined)
  t.is(date('News 1.\n- 2. May 2019'), '2019-05-02T12:00:00.000Z')
  t.is(date('1. -\n2. May 2019'), '2019-05-02T12:00:00.000Z')
  t.is(date('1. und\nam 2. May 2019'), '2019-05-02T12:00:00.000Z')
  t.is(date('1. - 2.\nMay - 3. May 2019'), '2019-05-03T12:00:00.000Z')
})

test('.date reads the first day of days written with a dot', t => {
  const connectors = [
    ...'-–—/+&,',
    'to',
    'until',
    'through',
    'till',
    'and',
    'or',
    'bis',
    'und',
    'til',
    'og',
    'bis zum',
    'und am',
    'til den',
    'og den'
  ]
  for (const connector of connectors) {
    const value = `1. ${connector} 3. August 2009`
    t.is(date(value), '2009-08-01T12:00:00.000Z', value)
  }
  t.is(date('1.-3. August 2009'), '2009-08-01T12:00:00.000Z')
  t.is(date('1., 2. und 3. August 2009'), '2009-08-01T12:00:00.000Z')
  t.is(date('30. July - 2. August 2009'), '2009-07-30T12:00:00.000Z')
  t.is(date('30. Nov. bis 2. Dec. 2009'), '2009-11-30T12:00:00.000Z')
  t.is(date('30./July - 2. August 2009'), '2009-07-30T12:00:00.000Z')
  t.is(
    date('30. July, 31. July und 1. August 2009'),
    '2009-07-30T12:00:00.000Z'
  )
  t.is(date('1., 2. June und 3. July 2009'), '2009-06-01T12:00:00.000Z')
})

test('.date reads a day with a dot next to any date separator', t => {
  for (const value of [
    '6.August 2009',
    '6.-August 2009',
    '6./August 2009',
    '6. of August 2009',
    '6. August-2009',
    '6. August/2009',
    '6. August, 2009',
    '6. August2009'
  ]) {
    t.is(date(value), '2009-08-06T12:00:00.000Z', value)
  }
})

test('.date reads a day with a dot before every month', t => {
  for (let month = 0; month < 12; month++) {
    const expected = new Date(Date.UTC(2009, month, 6, 12))
    for (const format of ['long', 'short']) {
      const name = expected.toLocaleString('en', { month: format })
      t.is(date(`6. ${name} 2009`), expected.toISOString(), name)
    }
  }
})

test('.date reads a long list of days written with a dot', t => {
  const days = Array.from({ length: 30 }, (_, index) => `${index + 1}.`)
  t.is(date(`${days.join(', ')} August 2009`), '2009-08-01T12:00:00.000Z')
  t.is(date('31. June 2019, 6. August 2009'), '2009-08-06T12:00:00.000Z')
})

test('.date reads only a day of the month as a day with a dot', t => {
  t.is(date('01. May 2019'), '2019-05-01T12:00:00.000Z')
  t.is(date('10. May 2019'), '2019-05-10T12:00:00.000Z')
  t.is(date('29. May 2019'), '2019-05-29T12:00:00.000Z')
  t.is(date('31. May 2019'), '2019-05-31T12:00:00.000Z')
  t.is(date('0. May 2019'), '2019-05-01T12:00:00.000Z')
  t.is(date('32. May 2019'), '2019-05-01T12:00:00.000Z')
  t.is(date('1.-39. May 2019'), '2019-05-01T12:00:00.000Z')
  t.is(date('1,5. May 2019'), '2019-05-01T12:00:00.000Z')
  t.is(date('2. May 10, 2019'), '2019-05-10T12:00:00.000Z')
})

test('.date does not read the end of a time as a day', t => {
  t.is(date('12:06. August 2009'), '2009-08-01T12:06:00.000Z')
  t.is(date('14.05. May 2021'), '2021-05-01T14:05:00.000Z')
  t.is(date('14:05:06. May 2021'), '2021-05-01T14:05:06.000Z')
  t.is(date('12：06. August 2009'), '2009-08-01T12:06:00.000Z')
  t.is(date('Published at 10:30. May 2021'), '2021-05-01T10:30:00.000Z')
  t.is(date('10:30. - 5. May 2021'), '2021-05-05T12:00:00.000Z')
  t.is(date('10:30., 5., 6. May 2021'), '2021-05-05T12:00:00.000Z')
})

test('.date ignores a day with a dot before a five digit number', t => {
  t.is(date('6. August 20090'), undefined)
})

test('.date ignores a time without a date', t => {
  t.is(date('5:11 AM'), undefined)
  t.is(date('29. Juni 2017, 23:39'), undefined)
  t.is(date('Mo - Fr 9:00 - 18:00'), undefined)
  t.is(date('20201123T17:03:00Z'), undefined)
  t.is(date('10:42 AM | Dec 25, 2018'), '2018-12-25T12:00:00.000Z')
  t.is(date('5:11 AM\nMay 3, 2019'), '2019-05-03T12:00:00.000Z')
  t.is(date('14:05, 5 June 2019'), '2019-06-05T14:05:00.000Z')
  t.is(date('5pm to May 3 2019'), '2019-05-03T17:00:00.000Z')
  t.is(date('10pm - 2am'), undefined)
  t.is(date('5:11 AM', null), undefined)
  t.is(date('morning at 9:12'), undefined)
})

test('.date keeps a time next to a relative date', t => {
  // 2026-12-25 is a Friday
  const dateAt = value => withNow('2026-12-25T08:00:00.000Z', () => date(value))
  t.is(dateAt('Today, 14:37'), '2026-12-25T14:37:00.000Z')
  t.is(dateAt('yesterday at 5pm'), '2026-12-24T17:00:00.000Z')
  t.is(dateAt('Monday 10:00'), '2026-12-28T10:00:00.000Z')
  t.is(dateAt('2 hours ago'), '2026-12-25T06:00:00.000Z')
  t.is(dateAt('This morning at 9:12'), '2026-12-25T09:12:00.000Z')
  t.is(dateAt('this afternoon at 3pm'), '2026-12-25T15:00:00.000Z')
  t.is(dateAt('this evening at 7'), '2026-12-25T19:00:00.000Z')
  t.is(dateAt('this night at 9'), '2026-12-25T21:00:00.000Z')
  t.is(dateAt('this noon'), '2026-12-25T12:00:00.000Z')
  t.is(dateAt('this midday'), '2026-12-25T12:00:00.000Z')
  t.truthy(dateAt('this midnight'))
  t.is(dateAt('this day at 5pm'), '2026-12-25T17:00:00.000Z')
  t.is(dateAt('at 9:12 this morning'), '2026-12-25T09:12:00.000Z')
})

test('.date reads a time without a date as today with `allowTimeOnly`', t => {
  withNow('2026-12-25T08:00:00.000Z', () =>
    t.is(date('5:11 AM', { allowTimeOnly: true }), '2026-12-25T05:11:00.000Z')
  )
})

test('author and description accept null options for non-string input', t => {
  t.is(author(1, null), undefined)
  t.is(description(1, null), undefined)
})

test('image honors an explicit ext when rejecting media', t => {
  t.is(image('https://example.com/asset', { ext: 'mp4' }), undefined)
  t.is(image('https://example.com/asset', { ext: 'mp3' }), undefined)
  t.is(
    image('https://example.com/asset', { ext: 'png' }),
    'https://example.com/asset'
  )
})
