'use strict'

const { readFile } = require('fs/promises')
const { resolve } = require('path')
const test = require('ava').default

const metascraperX = require('metascraper-x')

const createMetascraper = (...args) =>
  require('metascraper')([
    metascraperX(...args),
    require('metascraper-author')(),
    require('metascraper-date')(),
    require('metascraper-image')(),
    require('metascraper-video')(),
    require('metascraper-description')(),
    require('metascraper-lang')(),
    require('metascraper-publisher')(),
    require('metascraper-title')(),
    require('metascraper-url')()
  ])

test('from a X profile', async t => {
  const url = 'https://x.com/kikobeats?mx=2'
  const html = await readFile(resolve(__dirname, 'fixtures/profile.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('no profile title for routes that are not a profile', async t => {
  const metascraper = require('metascraper')([metascraperX()])
  const html = '<html></html>'
  const reservedRoutes = [
    'about',
    'account',
    'compose',
    'explore',
    'hashtag',
    'help',
    'home',
    'i',
    'intent',
    'login',
    'logout',
    'messages',
    'notifications',
    'privacy',
    'search',
    'settings',
    'share',
    'signup',
    'subscription',
    'tos'
  ]
  const urls = [
    'https://x.com/',
    'https://x.com/Home',
    'https://x.com/i/flow/login',
    'https://x.com/search?q=node',
    'https://x.com/settings/account',
    'https://x.com/account/access',
    'https://twitter.com/home',
    'https://x.com/kiko-beats',
    'https://x.com/kiko.beats',
    'https://x.com/Abc_123_xyz_7890',
    'https://x.com/en/tos',
    'https://x.com/es/privacy',
    'https://x.com/EN/TOS',
    ...reservedRoutes.map(route => `https://x.com/${route}`)
  ]
  for (const url of urls) {
    const { title } = await metascraper({ url, html })
    t.is(title, null, url)
  }
})

test('profile title for any valid username', async t => {
  const metascraper = require('metascraper')([metascraperX()])
  const html = '<html></html>'
  for (const username of ['kikobeats', 'Abc_123_xyz_789', 'x', '_1']) {
    const { title } = await metascraper({
      url: `https://x.com/${username}/status/1`,
      html
    })
    t.is(title, `@${username} on X`, username)
  }
})

test('from a X profile from og:image', async t => {
  const url = 'https://x.com/kikobeats?mx=2'
  const html = await readFile(resolve(__dirname, 'fixtures/profile-og.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

const resolveUrl = async shortUrl => {
  // Don't follow the final hop: destinations like teslahunt.io can be dead
  // while t.co still knows the Location.
  const response = await fetch(shortUrl, { method: 'HEAD', redirect: 'manual' })
  const location = response.headers.get('location') || shortUrl
  const urlObj = new URL(location)
  urlObj.search = ''
  return urlObj.toString().replace('https://', '').replace(/\/$/, '')
}

test('keeps original URL when resolveUrl throws synchronously', async t => {
  const url = 'https://x.com/kikobeats?mx=2'
  const html = await readFile(resolve(__dirname, 'fixtures/profile.html'))
  const metascraper = createMetascraper({
    resolveUrl: () => {
      throw new Error('boom')
    }
  })
  const metadata = await metascraper({ url, html })
  t.true(metadata.description.includes('https://t.co/4PQvCsVNsA'))
})

test('from a X profile resolving URLs', async t => {
  const url = 'https://x.com/Kikobeats'
  const html = await readFile(resolve(__dirname, 'fixtures/profile.html'))
  const metascraper = createMetascraper({ resolveUrl })
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a X profile from og:image resolving URLs', async t => {
  const url = 'https://x.com/Kikobeats'
  const html = await readFile(resolve(__dirname, 'fixtures/profile-og.html'))
  const metascraper = createMetascraper({ resolveUrl })
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a X profile with posts with video', async t => {
  const url = 'https://x.com/javilop'
  const html = await readFile(resolve(__dirname, 'fixtures/profile-video.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a X profile with posts with video from og:image', async t => {
  const url = 'https://x.com/javilop'
  const html = await readFile(
    resolve(__dirname, 'fixtures/profile-video-og.html')
  )
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post', async t => {
  const url = 'https://x.com/realDonaldTrump/status/1222907250383245320'
  const html = await readFile(resolve(__dirname, 'fixtures/post.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post from og:image', async t => {
  const url = 'https://x.com/realDonaldTrump/status/1222907250383245320'
  const html = await readFile(resolve(__dirname, 'fixtures/post-og.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a gif', async t => {
  const url = 'https://x.com/Kikobeats/status/880139124791029763'
  const html = await readFile(resolve(__dirname, 'fixtures/post-gif.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a gif from og:image', async t => {
  const url = 'https://x.com/Kikobeats/status/880139124791029763'
  const html = await readFile(resolve(__dirname, 'fixtures/post-gif-og.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a link', async t => {
  const url = 'https://x.com/Forbes/status/2016058596782670275'
  const html = await readFile(resolve(__dirname, 'fixtures/post-link.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with an image', async t => {
  const url = 'https://x.com/UaSmart/status/934106870834454529'
  const html = await readFile(resolve(__dirname, 'fixtures/post-image.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with an image from og:image', async t => {
  const url = 'https://x.com/UaSmart/status/934106870834454529'
  const html = await readFile(resolve(__dirname, 'fixtures/post-image-og.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a video', async t => {
  const url = 'https://x.com/verge/status/957383241714970624'
  const html = await readFile(resolve(__dirname, 'fixtures/post-video.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a video from og:image', async t => {
  const url = 'https://x.com/verge/status/957383241714970624'
  const html = await readFile(resolve(__dirname, 'fixtures/post-video-og.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})

test('from a post with a name containing "on X"', async t => {
  const url = 'https://x.com/elonx/status/1234567890'
  const html = await readFile(resolve(__dirname, 'fixtures/post-on-x.html'))
  const metascraper = createMetascraper()
  const metadata = await metascraper({ url, html })
  t.snapshot(metadata)
})
