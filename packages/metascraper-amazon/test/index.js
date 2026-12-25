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

const amazonOnly = () => require('metascraper')([require('..')()])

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

  // "Current Time 0:00" of the video player isn't a date
  t.is(date, null)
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

  // "Current Time 0:00" of the video player isn't a date
  t.is(date, null)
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

test('read the main product image before another .a-dynamic-image', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg" data-old-hires="https://m.media-amazon.com/images/I/other._AC_SL1500_.jpg">
<div id="imgTagWrapperId"><img id="landingImage" class="a-dynamic-image" data-old-hires="" src="https://m.media-amazon.com/images/I/product._AC_SX679_.jpg"></div>
</body></html>`
  const url = 'https://www.amazon.com/dp/B0123456789'
  const metadata = await metascraper({ html, url })

  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/product._AC_SX679_.jpg'
  )
})

test('read #imgBlkFront before another .a-dynamic-image', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg" data-old-hires="https://m.media-amazon.com/images/I/other._AC_SL1500_.jpg">
<img id="imgBlkFront" class="a-dynamic-image" src="https://m.media-amazon.com/images/I/book._SY466_.jpg">
</body></html>`
  const url = 'https://www.amazon.com/dp/1849757097'
  const metadata = await metascraper({ html, url })

  t.is(metadata.image, 'https://m.media-amazon.com/images/I/book._SY466_.jpg')
})

test('read #landingImage before an earlier #imgTagWrapperId img', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<div id="imgTagWrapperId"><img src="https://m.media-amazon.com/images/I/wrapper._SX300_.jpg" data-old-hires="https://m.media-amazon.com/images/I/wrapper._SL1500_.jpg"></div>
<img id="landingImage" src="https://m.media-amazon.com/images/I/landing._SX300_.jpg" data-old-hires="https://m.media-amazon.com/images/I/landing._SL1500_.jpg">
</body></html>`
  const url = 'https://www.amazon.com/dp/B0123456789'
  const metadata = await metascraper({ html, url })

  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/landing._SL1500_.jpg'
  )
})

test('read #imgBlkFront before an earlier #imgTagWrapperId img', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<div id="imgTagWrapperId"><img src="https://m.media-amazon.com/images/I/wrapper._SX300_.jpg"></div>
<img id="imgBlkFront" src="https://m.media-amazon.com/images/I/book._SY466_.jpg">
</body></html>`
  const metadata = await metascraper({
    html,
    url: 'https://www.amazon.com/dp/1849757097'
  })
  t.is(metadata.image, 'https://m.media-amazon.com/images/I/book._SY466_.jpg')
})

test('read the main image from #imgTagWrapperId img alone', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<div id="imgTagWrapperId"><img src="https://m.media-amazon.com/images/I/wrapper._SX300_.jpg" data-old-hires="https://m.media-amazon.com/images/I/wrapper._SL1500_.jpg"></div>
<img src="https://m.media-amazon.com/images/I/other._SX300_.jpg">
</body></html>`
  const url = 'https://www.amazon.com/dp/B0123456789'
  const metadata = await metascraper({ html, url })

  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/wrapper._SL1500_.jpg'
  )
})

test('read #imgTagWrapperId img before an earlier .a-dynamic-image', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg">
<div id="imgTagWrapperId"><img src="https://m.media-amazon.com/images/I/wrapper._SX300_.jpg"></div>
</body></html>`
  const metadata = await metascraper({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/wrapper._SX300_.jpg'
  )
})

const PIXEL_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

for (const [name, attributes] of [
  ['src', `src="${PIXEL_GIF}"`],
  ['uppercase src', `src="${PIXEL_GIF.replace('data:', 'DATA:')}"`],
  ['data-old-hires', `data-old-hires="${PIXEL_GIF}"`]
]) {
  test(`skip a data uri main image ${name} for a later .a-dynamic-image`, async t => {
    const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg">
<img id="landingImage" ${attributes}>
</body></html>`
    const metadata = await metascraper({
      html,
      url: 'https://www.amazon.com/dp/B0123456789'
    })
    t.is(
      metadata.image,
      'https://m.media-amazon.com/images/I/other._AC_SS260_.jpg'
    )
  })
}

test('skip a main image that is a video for its src', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img id="landingImage" data-old-hires="https://m.media-amazon.com/images/I/clip.mp4" src="https://m.media-amazon.com/images/I/product._AC_SX679_.jpg">
</body></html>`
  const metadata = await amazonOnly()({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/product._AC_SX679_.jpg'
  )
})

test('read the next main image selector behind a data uri', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg">
<img id="landingImage" src="${PIXEL_GIF}">
<img id="imgBlkFront" src="https://m.media-amazon.com/images/I/book._SY466_.jpg">
</body></html>`
  const metadata = await metascraper({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(metadata.image, 'https://m.media-amazon.com/images/I/book._SY466_.jpg')
})

for (const src of [` ${PIXEL_GIF}`, 'javascript:void(0)', 'about:blank', '']) {
  test(`read #imgBlkFront behind a #landingImage src of ${JSON.stringify(
    src.slice(0, 12)
  )}`, async t => {
    const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg">
<img id="landingImage" src="${src}">
<img id="imgBlkFront" src="https://m.media-amazon.com/images/I/book._SY466_.jpg">
</body></html>`
    const metadata = await metascraper({
      html,
      url: 'https://www.amazon.com/dp/B0123456789'
    })
    t.is(metadata.image, 'https://m.media-amazon.com/images/I/book._SY466_.jpg')
  })
}

test('skip a .a-dynamic-image src that is not a url', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="javascript:void(0)">
</body></html>`
  const metadata = await amazonOnly()({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(metadata.image, null)
})

test('keep the rules of one instance out of another instance', async t => {
  const disabled = require('..')()
  disabled.test = () => false
  const scraper = require('metascraper')([disabled])
  require('metascraper')([require('..')()])
  const html = `<!DOCTYPE html><html><head></head><body>
<img id="landingImage" src="https://m.media-amazon.com/images/I/product.jpg">
</body></html>`
  const metadata = await scraper({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(metadata.image, null)
})

test('read #landingImage src before data-old-hires of a later main image selector', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img id="landingImage" src="https://m.media-amazon.com/images/I/landing._SX300_.jpg">
<div id="imgTagWrapperId"><img src="https://m.media-amazon.com/images/I/wrapper._SX300_.jpg" data-old-hires="https://m.media-amazon.com/images/I/wrapper._SL1500_.jpg"></div>
<img id="imgBlkFront" data-old-hires="https://m.media-amazon.com/images/I/book._SL1500_.jpg">
</body></html>`
  const metadata = await metascraper({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/landing._SX300_.jpg'
  )
})

test('read data-old-hires of .a-dynamic-image before its src', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg" data-old-hires="https://m.media-amazon.com/images/I/other._AC_SL1500_.jpg">
</body></html>`
  const metadata = await amazonOnly()({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/other._AC_SL1500_.jpg'
  )
})

test('read .a-dynamic-image src without data-old-hires', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg">
</body></html>`
  const metadata = await amazonOnly()({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/other._AC_SS260_.jpg'
  )
})

test('skip a .a-dynamic-image data-old-hires that is not a url', async t => {
  const html = `<!DOCTYPE html><html><head></head><body>
<img class="a-dynamic-image" src="https://m.media-amazon.com/images/I/other._AC_SS260_.jpg" data-old-hires="javascript:void(0)">
</body></html>`
  const metadata = await amazonOnly()({
    html,
    url: 'https://www.amazon.com/dp/B0123456789'
  })
  t.is(
    metadata.image,
    'https://m.media-amazon.com/images/I/other._AC_SS260_.jpg'
  )
})
