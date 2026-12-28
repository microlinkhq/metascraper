'use strict'

const cheerio = require('cheerio')
const test = require('ava').default
const v8 = require('v8')
const vm = require('vm')

const { $jsonld } = require('..')
const { jsonld } = require('../src/jsonld')

test('empty object if JSON-LD is not preset into the html', t => {
  const $ = cheerio.load('')
  const data = jsonld($)
  t.deepEqual(data, [])
})

test('normalize @graph', t => {
  const content = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article'
      },
      {
        '@type': 'WebPage'
      }
    ]
  }

  const html = `
      <script type="application/ld+json"> { "@context": "http://schema.org", "@type": "Organization", "url": "https://bykvu.com/ru", "logo": "https://bykvu.com/wp-content/themes/bykvu/img/logo.svg" } </script>
      <script type="application/ld+json">${JSON.stringify(content)}</script>
      `

  const $ = cheerio.load(html)
  const data = jsonld($)
  t.snapshot(data)
})

test('parse JSON-LD from markup if it is present', t => {
  const $ = cheerio.load(
    '<script type="application/ld+json">{"@context":"http://schema.org","@type":"NewsArticle","mainEntityOfPage":"https://www.theverge.com/2017/11/16/16667366/tesla-semi-truck-announced-price-release-date-electric-self-driving","headline":"This is the Tesla Semi truck","description":"500 miles of range and more aerodynamic than a supercar","speakable":{"@type":"SpeakableSpecification","xpath":["/html/head/title","/html/head/meta[@name=\'description\']/@content"]},"datePublished":"2017-11-16T23:47:07-05:00","dateModified":"2017-11-16T23:47:07-05:00","author":{"@type":"Person","name":"Zac Estrada"},"publisher":{"@type":"Organization","name":"The Verge","logo":{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/uploads/chorus_asset/file/13668586/google_amp.0.png","width":600,"height":60}},"about":{"@type":"Event","name":"Tesla Semi Truck Event 2017","startDate":"2017-11-17T04:00:00+00:00","location":{"@type":"Place","name":"Tesla Motors factory","address":"Hawthorne, California, USA"}},"image":[{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/k8ssXKPAuRwxa1pKew982ZMgv0o=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1400},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/l6nkV8CkJIdUrJIzHFWUFc1zLRM=/1400x1050/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1050},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/5Sqo6J73lBi1hwzEiKCQy6FLx3I=/1400x788/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":788}]}</script>'
  )
  const data = jsonld($)
  t.snapshot(data)
})

test('ensure to return first value', t => {
  const $ = cheerio.load(
    '<script type="application/ld+json">[{"@context":"http://schema.org","@type":"NewsArticle","mainEntityOfPage":"https://www.theverge.com/2017/11/16/16667366/tesla-semi-truck-announced-price-release-date-electric-self-driving","headline":"This is the Tesla Semi truck","description":"500 miles of range and more aerodynamic than a supercar","speakable":{"@type":"SpeakableSpecification","xpath":["/html/head/title","/html/head/meta[@name=\'description\']/@content"]},"datePublished":"2017-11-16T23:47:07-05:00","dateModified":"2017-11-16T23:47:07-05:00","author":{"@type":"Person","name":"Zac Estrada"},"publisher":{"@type":"Organization","name":"The Verge","logo":{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/uploads/chorus_asset/file/13668586/google_amp.0.png","width":600,"height":60}},"about":{"@type":"Event","name":"Tesla Semi Truck Event 2017","startDate":"2017-11-17T04:00:00+00:00","location":{"@type":"Place","name":"Tesla Motors factory","address":"Hawthorne, California, USA"}},"image":[{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/k8ssXKPAuRwxa1pKew982ZMgv0o=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1400},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/l6nkV8CkJIdUrJIzHFWUFc1zLRM=/1400x1050/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1050},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/5Sqo6J73lBi1hwzEiKCQy6FLx3I=/1400x788/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":788}]}]</script>'
  )
  const data = jsonld($)
  t.true(Object.keys(data).length > 0)
})

test('reads multiple JSON-LD blocks', t => {
  const $ =
    cheerio.load(`<script type="application/ld+json"> { "@context": "http://schema.org", "@type": "Organization", "url": "https://bykvu.com/ru", "logo": "https://bykvu.com/wp-content/themes/bykvu/img/logo.svg" } </script>
        <script type="application/ld+json"> { "@context": "http://schema.org", "@type": "NewsArticle", "mainEntityOfPage": { "@type": "WebPage", "@id": "https://bykvu.com/ru/bukvy/uchenye-nazvali-depressiju-prichinoj-22-opasnyh-zabolevanij/" }, "headline": "Ученые назвали депрессию причиной 22 опасных заболеваний", "image": [ "https://bykvu.com/wp-content/themes/bykvu/includes/images/noimage_large.jpg" ], "datePublished": "2019-09-09T00:29:09+02:00", "dateModified": "2019-09-09T00:29:09+02:00", "author": { "@type": "Person", "name": "Буквы" }, "publisher": { "@type": "Organization", "name": "Буквы", "logo": { "@type": "ImageObject", "url": "https://bykvu.com/wp-content/themes/bykvu/img/apple-icon-180x180.png" } }, "description": "Ученые австралийского центра точного здравоохранения при Университете Южной Австралии выяснили, что депрессия является причиной 22 различных заболеваний." } </script>
        <script type="application/ld+json"> { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [ { "@type": "ListItem", "position": 1, "item": { "@id": "https://bykvu.com/ru", "name": "Буквы" } }, { "@type": "ListItem", "position": 2, "item": { "@id": "https://bykvu.com/ru/category/bukvy/", "name": "Новости" } }, { "@type": "ListItem", "position": 3, "item": { "@id": "https://bykvu.com/ru/bukvy/uchenye-nazvali-depressiju-prichinoj-22-opasnyh-zabolevanij/", "name": "Ученые назвали депрессию причиной 22 опасных заболеваний" } } ] } </script>`)

  const data = jsonld($)
  t.is(Object.keys(data).length, 3)
})

test('only caches the last invocation', t => {
  const html =
    '<script type="application/ld+json">[{"@context":"http://schema.org","@type":"NewsArticle","mainEntityOfPage":"https://www.theverge.com/2017/11/16/16667366/tesla-semi-truck-announced-price-release-date-electric-self-driving","headline":"This is the Tesla Semi truck","description":"500 miles of range and more aerodynamic than a supercar","speakable":{"@type":"SpeakableSpecification","xpath":["/html/head/title","/html/head/meta[@name=\'description\']/@content"]},"datePublished":"2017-11-16T23:47:07-05:00","dateModified":"2017-11-16T23:47:07-05:00","author":{"@type":"Person","name":"Zac Estrada"},"publisher":{"@type":"Organization","name":"The Verge","logo":{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/uploads/chorus_asset/file/13668586/google_amp.0.png","width":600,"height":60}},"about":{"@type":"Event","name":"Tesla Semi Truck Event 2017","startDate":"2017-11-17T04:00:00+00:00","location":{"@type":"Place","name":"Tesla Motors factory","address":"Hawthorne, California, USA"}},"image":[{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/k8ssXKPAuRwxa1pKew982ZMgv0o=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1400},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/l6nkV8CkJIdUrJIzHFWUFc1zLRM=/1400x1050/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":1050},{"@type":"ImageObject","url":"https://cdn.vox-cdn.com/thumbor/5Sqo6J73lBi1hwzEiKCQy6FLx3I=/1400x788/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/9699573/Semi_Front_Profile.jpg","width":1400,"height":788}]}]</script>'

  const $ = cheerio.load(html)
  const $mutate = cheerio.load($.html())
  const json = jsonld($)

  // Remove the script from the document. This never happens in the
  // codebase, but it's done to show that the last invocation is cached
  // because the value of $ does not change when we do this.
  $mutate('script[type="application/ld+json"]').remove()

  // Load the HTML again and use it to process with jsonld. We will expect
  // that the mutate created does not equal to original, even though it has the
  // same arguments.
  t.notDeepEqual(json, jsonld($mutate))

  // Load it and process it with the same instance of cheerio. Because this
  // is the same arguments used in json1, json2 should be equal to one
  // another.
  t.deepEqual(json, jsonld(cheerio.load($.html())))
})

test('parse json with break lines', t => {
  const $ =
    cheerio.load(`<script type="application/ld+json">{"@context":"https://schema.org","mainEntity":{"description":"This is an example
🌐 of a multiline description
📬 to see how it is parsed
📧 and how it is decoded"}}</script>`)
  t.snapshot(jsonld($))
})

test('returns empty array if JSON-LD is invalid', t => {
  const $ = cheerio.load('<script type="application/ld+json">{{</script>')
  t.deepEqual(jsonld($), [])
})

test('ignore @graph if it is not an array', t => {
  const $ = cheerio.load(
    '<script type="application/ld+json">{"@context":"http://schema.org","@graph":{"1":{"@id":"https://www.mobeforlife.com/#identity","@type":"MedicalOrganization","sameAs":["https://www.facebook.com/mobeforlife/","https://www.linkedin.com/company/mob%C4%93-llc","https://www.instagram.com/mobeforlife/"]},"2":{"@id":"#creator","@type":"Organization"},"3":{"@type":"BreadcrumbList","description":"Breadcrumbs list","itemListElement":[{"@type":"ListItem","item":"https://www.mobeforlife.com/","name":"Home","position":1},{"@type":"ListItem","item":"https://www.mobeforlife.com/blog/smart-goals-put-your-goals-within-reach","name":"SMART Goals: Put your goals within reach.","position":2}],"name":"Breadcrumbs"}}}</script>'
  )

  t.deepEqual(jsonld($), [{ '@context': 'http://schema.org' }])
})

test('respect root nodes under no @graph', t => {
  const $ = cheerio.load(
    '<script type="application/ld+json">[{"@type":"NewsArticle"},{"@type":"BreadcrumbList"}]</script>'
  )
  t.deepEqual(jsonld($), [
    { '@type': 'NewsArticle' },
    { '@type': 'BreadcrumbList' }
  ])
})

test('group all properties of the same node together', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Acme Inc"
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "name": "Breadcrumbs"
    },
    {
      "@type": "Article",
      "headline": "Hello World"
    }
  ]
}
</script>`)

  t.deepEqual(jsonld($), [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Acme Inc'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      name: 'Breadcrumbs'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Hello World'
    }
  ])
})

test('$jsonld finds nested contentUrl under mainEntity', t => {
  const expected = 'https://audio-ssl.itunes.apple.com/example/preview.m4a'
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "MusicRecording",
        "name": "Example Track",
        "contentUrl": "${expected}"
      }
    }
    </script>`)
  t.is($jsonld('contentUrl')($), expected)
})

test('$jsonld finds nested property inside @graph item', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "name": "Home"
        },
        {
          "@type": "MusicAlbum",
          "track": {
            "@type": "MusicRecording",
            "contentUrl": "https://example.com/track.m4a"
          }
        }
      ]
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/track.m4a')
})

test('$jsonld traverses arrays to find property', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "MusicAlbum",
      "track": [
        { "@type": "MusicRecording", "name": "Track 1" },
        { "@type": "MusicRecording", "name": "Track 2", "contentUrl": "https://example.com/t2.m4a" }
      ]
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/t2.m4a')
})

test('$jsonld resolves object with .name to its name string', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "nested": {
        "author": { "@type": "Person", "name": "Jane Doe" }
      }
    }
    </script>`)
  t.is($jsonld('author')($), 'Jane Doe')
})

test('$jsonld returns first match when multiple nested values exist', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "MusicAlbum",
      "track": [
        { "@type": "MusicRecording", "contentUrl": "https://example.com/first.m4a" },
        { "@type": "MusicRecording", "contentUrl": "https://example.com/second.m4a" }
      ]
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/first.m4a')
})

test('$jsonld prefers direct path over recursive search', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "contentUrl": "https://example.com/top-level.m4a",
      "associatedMedia": {
        "contentUrl": "https://example.com/nested.m4a"
      }
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/top-level.m4a')
})

test('$jsonld returns undefined for truly missing properties', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Hello"
    }
    </script>`)
  t.is($jsonld('contentUrl')($), undefined)
})

test('$jsonld decodes HTML entities from recursive results', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "Article",
        "headline": "Rock &amp; Roll"
      }
    }
    </script>`)
  t.is($jsonld('headline')($), 'Rock & Roll')
})

test('$jsonld handles deeply nested properties (3+ levels)', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "MusicAlbum",
        "byArtist": {
          "@type": "MusicGroup",
          "track": {
            "@type": "MusicRecording",
            "contentUrl": "https://example.com/deep.m4a"
          }
        }
      }
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/deep.m4a')
})

test('$jsonld finds property across multiple JSON-LD blocks', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    { "@context": "https://schema.org", "@type": "Organization", "name": "Acme" }
    </script>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "MusicRecording",
        "contentUrl": "https://example.com/audio.m4a"
      }
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/audio.m4a')
})

test('$jsonld preserves falsy primitives (0, false) from recursive search', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "Product",
        "offers": { "@type": "Offer", "price": 0 }
      }
    }
    </script>`)
  t.is($jsonld('price')($), 0)
})

test('$jsonld prefers direct get() in later block over recursive match in earlier block', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "mainEntity": {
        "@type": "MusicRecording",
        "contentUrl": "https://example.com/nested.m4a"
      }
    }
    </script>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "contentUrl": "https://example.com/direct.m4a"
    }
    </script>`)
  t.is($jsonld('contentUrl')($), 'https://example.com/direct.m4a')
})

test('$jsonld ignores @context when it is an object with property definitions', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": {
        "@vocab": "http://schema.org/",
        "name": "http://schema.org/name",
        "description": "http://schema.org/description"
      },
      "@type": "Article",
      "name": "Actual Article Title"
    }
    </script>`)
  t.is($jsonld('name')($), 'Actual Article Title')
  t.is($jsonld('description')($), undefined)
})

test('$jsonld does not convert ImageObject with .name to its name string', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SocialMediaPosting",
      "image": {
        "@type": "ImageObject",
        "name": "photo.jpg",
        "url": "https://example.com/photo.jpg",
        "contentUrl": "https://example.com/photo.jpg"
      }
    }
    </script>`)
  const result = $jsonld('image')($)
  t.is(typeof result, 'object')
  t.is(result.url, 'https://example.com/photo.jpg')
})

test('$jsonld joins multiple author names from array of Person objects', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "author": [
        { "@type": "Person", "name": "David K. Li" },
        { "@type": "Person", "name": "Doha Madani" }
      ]
    }
    </script>`)
  t.is($jsonld('author.name')($), 'David K. Li and Doha Madani')
})

test('$jsonld returns full object for direct get() when object has .name and non-name properties', t => {
  const $ = cheerio.load(`
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "publisher": {
        "@type": "Organization",
        "name": "Acme Corp",
        "logo": { "url": "https://example.com/logo.png", "width": 100, "height": 100 }
      }
    }
    </script>`)
  const result = $jsonld('publisher')($)
  t.is(typeof result, 'object')
  t.is(result.name, 'Acme Corp')
})

test('$jsonldValues reads every value of a property, nested and decoded, in document order', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const $ = cheerio.load(`
    <script type="application/ld+json">{"@type":"VideoObject","contentUrl":"https://a.com/1.m3u8"}</script>
    <script type="application/ld+json">{"@type":"Article","video":{"@type":"VideoObject","contentUrl":"https://a.com/2.mp4?x=1&amp;y=2"}}</script>
    <script type="application/ld+json">{"@graph":[{"@type":"VideoObject","contentUrl":["https://a.com/3.mp4","https://a.com/4.mp4"]},{"@type":"VideoObject","contentUrl":7}]}</script>
  `)
  t.deepEqual($jsonldValues('contentUrl')($), [
    'https://a.com/1.m3u8',
    'https://a.com/2.mp4?x=1&y=2',
    'https://a.com/3.mp4',
    'https://a.com/4.mp4'
  ])
})

test('$jsonldValues reads a nested value after a direct one on the same node', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const $ = cheerio.load(
    '<script type="application/ld+json">{"contentUrl":"https://a.com/1.m3u8","video":{"contentUrl":"https://a.com/2.mp4"}}</script>'
  )
  t.deepEqual($jsonldValues('contentUrl')($), [
    'https://a.com/1.m3u8',
    'https://a.com/2.mp4'
  ])
})

test('$metaAll reads every matching tag, by name or property, in order', t => {
  const { $metaAll } = require('../src/dom')
  const $ = cheerio.load(
    '<meta property="og:video" content="a"><meta name="OG:VIDEO" content="b"><meta property="og:image" content="c">'
  )
  t.deepEqual($metaAll('og:video')($), ['a', 'b'])
})

test('$jsonldValues reads a node nested deeper than the call stack', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const depth = 100000
  const deep =
    '{"a":'.repeat(depth) +
    '{"contentUrl":"https://a.com/3.mp4"}' +
    '}'.repeat(depth)
  const json = `{"contentUrl":"https://a.com/1.m3u8","video":{"contentUrl":"https://a.com/2.mp4"},"deep":${deep}}`
  const $ = cheerio.load(`<script type="application/ld+json">${json}</script>`)
  t.deepEqual($jsonldValues('contentUrl')($), [
    'https://a.com/1.m3u8',
    'https://a.com/2.mp4',
    'https://a.com/3.mp4'
  ])
})

test('$jsonldValues skips the term definitions of @context', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const $ = cheerio.load(`
    <script type="application/ld+json">{"@context":{"contentUrl":"https://a.com/context.mp4"},"@graph":[{"contentUrl":"https://a.com/1.mp4"}]}</script>
  `)
  t.deepEqual($jsonldValues('contentUrl')($), ['https://a.com/1.mp4'])
})

test('$jsonldValues reads an array longer than the argument limit', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const urls = Array.from(
    { length: 500000 },
    (_, index) => `https://a.com/${index}.mp4`
  )
  const $ = cheerio.load(
    `<script type="application/ld+json">{"contentUrl":${JSON.stringify(
      urls
    )}}</script>`
  )
  t.deepEqual($jsonldValues('contentUrl')($), urls)
})

const toFields = (length, value = 0) =>
  Object.fromEntries(
    Array.from({ length }, (_, index) => [`field${index}`, value])
  )

const toGraph = (props, items) =>
  JSON.stringify({
    ...props,
    headline: 'shared',
    '@graph': [...Array.from({ length: items }, () => ({})), { name: 'last' }]
  })

const toHtml = (json, scripts = 1) =>
  `<script type="application/ld+json">${json}</script>`.repeat(scripts)

const countCopies = $ =>
  jsonld($).filter(({ headline }) => headline === 'shared').length

const LARGE_GRAPHS = {
  'many fields': toHtml(toGraph(toFields(2000), 60000)),
  'one large field': toHtml(toGraph({ large: Array(10000).fill({}) }, 10000)),
  'a key that is an integer': toHtml(toGraph({ 1000: 0 }, 1000))
}

for (const [name, html] of Object.entries(LARGE_GRAPHS)) {
  test(`shared fields are not copied into every item of a large @graph: ${name}`, t => {
    const $ = cheerio.load(html)
    t.true(countCopies($) <= 2)
    t.is($jsonld('headline')($), 'shared')
    t.is($jsonld('name')($), 'last')
  })
}

test('shared fields are not copied into items with an integer key', t => {
  const graph = Array(1000).fill({ 1000: 0 })
  const json = JSON.stringify({ headline: 'shared', '@graph': graph })
  const $ = cheerio.load(toHtml(json))
  t.is(countCopies($), 2)
  t.is($jsonld('headline')($), 'shared')
})

for (const [name, item] of Object.entries({
  string: 'x'.repeat(200000),
  array: Array(200000).fill(0)
})) {
  test(`shared fields are not copied into an item that is a long ${name}`, t => {
    for (const graph of [[item], [{}, item]]) {
      const json = JSON.stringify({ headline: 'shared', '@graph': graph })
      const $ = cheerio.load(toHtml(json))
      t.true(jsonld($).includes(item) || jsonld($).some(Array.isArray))
      t.is($jsonld('headline')($), 'shared')
    }
  })
}

test('shared fields are copied into short strings and lists', t => {
  const graph = ['ab', ['c'], null, 1]
  const json = JSON.stringify({ headline: 'shared', '@graph': graph })
  t.deepEqual(jsonld(cheerio.load(toHtml(json))), [
    { headline: 'shared', 0: 'a', 1: 'b' },
    { headline: 'shared', 0: 'c' },
    { headline: 'shared' },
    { headline: 'shared' }
  ])
})

test('the characters copied are limited for the whole page', t => {
  const props = { large: 'x'.repeat(870) }
  const itemsPerScript = 101
  const $ = cheerio.load(toHtml(toGraph(props, itemsPerScript - 1), 3))
  t.is(countCopies($), itemsPerScript + 2 * 2)
})

test('a shared field nested too deeply to measure is still read', t => {
  const levels = 100000
  const nested = '{"a":'.repeat(levels) + '0' + '}'.repeat(levels)
  const json = `{"headline":"shared","nested":${nested},"@graph":[{},{}]}`
  t.is($jsonld('headline')(cheerio.load(toHtml(json))), 'shared')
})

test('broken JSON-LD is repaired up to a size for the whole page', t => {
  const broken = name => `{name:'${name}',text:'${'x'.repeat(60000)}'}`
  const $ = cheerio.load(toHtml(broken('first')) + toHtml(broken('second')))
  t.deepEqual(
    jsonld($).map(({ name }) => name),
    ['first']
  )
})

test('valid JSON-LD is read whatever its size', t => {
  const json = JSON.stringify({ name: 'ok', text: 'x'.repeat(300000) })
  t.is($jsonld('name')(cheerio.load(toHtml(json))), 'ok')
})

const LARGE_PROPS = { ...toFields(1000), headline: 'shared' }

test('a shared field wins over a later item of a large @graph', t => {
  const graph = [{}, ...Array(1000).fill({ headline: 'item' })]
  const $ = cheerio.load(
    toHtml(JSON.stringify({ ...LARGE_PROPS, '@graph': graph }))
  )
  t.is($jsonld('headline')($), 'shared')
})

test('a shared field is found when the first item of a large @graph blanks it', t => {
  const graph = [{ headline: '' }, ...Array(1000).fill({})]
  const $ = cheerio.load(
    toHtml(JSON.stringify({ ...LARGE_PROPS, '@graph': graph }))
  )
  t.is($jsonld('headline')($), 'shared')
})

test('an empty @graph has no items after a large one', t => {
  const $ = cheerio.load(
    toHtml(toGraph(toFields(1000), 1000)) +
      toHtml('{"name":"hidden","@graph":[]}')
  )
  t.false(jsonld($).some(({ name }) => name === 'hidden'))
})

test('$jsonldValues reads a value shared by every item once', t => {
  const { $jsonldValues } = require('../src/jsonld')
  const contentUrl = Array.from({ length: 200 }, (_, index) => `/${index}.mp4`)
  const $ = cheerio.load(toHtml(toGraph({ contentUrl }, 30)))
  t.deepEqual($jsonldValues('contentUrl')($), contentUrl)
})

test('shared fields are copied into every item of an ordinary @graph', t => {
  const items = jsonld(cheerio.load(toHtml(toGraph(toFields(10), 100))))
  t.is(items.length, 101)
  t.true(items.every(({ headline }) => headline === 'shared'))
})

const toSharedBlock = (description, graph, shared) =>
  cheerio.load(
    toHtml(
      JSON.stringify({
        name: 'Shared',
        description,
        ...shared,
        '@graph': graph
      })
    )
  )

for (const [name, first] of Object.entries({
  string: 'first-is-a-string',
  list: ['first-is-a-list']
})) {
  test(`a shared field wins at any size when the first @graph item is a ${name}`, t => {
    for (const length of [10, 60000]) {
      const $ = toSharedBlock('d'.repeat(length), [
        first,
        { name: 'Later item', url: 'https://example.com' }
      ])
      t.is($jsonld('name')($), 'Shared')
      t.is($jsonld('url')($), 'https://example.com')
    }
  })

  test(`an empty shared field stays empty at any size when the first @graph item is a ${name}`, t => {
    for (const length of [10, 60000]) {
      const $ = toSharedBlock(
        'd'.repeat(length),
        [first, { about: { name: 'Nested' } }],
        { name: '' }
      )
      t.is($jsonld('name')($), '')
    }
  })
}

test('the own field of a first @graph object wins over a shared one at any size', t => {
  for (const length of [10, 60000]) {
    const $ = toSharedBlock('d'.repeat(length), [
      { name: 'First item' },
      { name: 'Later item' }
    ])
    t.is($jsonld('name')($), 'First item')
  }
})

test('a value nested in a first @graph list wins over a shared nested one at any size', t => {
  for (const length of [10, 60000]) {
    const about = { sku: 'shared', text: 'x'.repeat(length) }
    const json = JSON.stringify({ about, '@graph': [[{ sku: 'first' }], {}] })
    t.is($jsonld('sku')(cheerio.load(toHtml(json))), 'first')
  }
})

test('a shared field blanked by a first @graph object stays hidden in it at any size', t => {
  for (const length of [10, 60000]) {
    const $ = toSharedBlock('d'.repeat(length), [
      { name: '' },
      { name: 'Later item' }
    ])
    t.is($jsonld('name')($), 'Later item')
  }
})

for (const [shape, { first, shared }] of Object.entries({
  'a string, with an integer key in the shared block': {
    first: 'first-is-a-string',
    shared: { 1000: 0 }
  },
  'a list, with an integer key in the shared block': {
    first: ['first-is-a-list'],
    shared: { 1000: 0 }
  },
  'an object, with an integer key in the shared block': {
    first: { url: 'https://example.com/first' },
    shared: { 1000: 0 }
  },
  'an object with an integer key': {
    first: { 1000: 0 },
    shared: {}
  }
})) {
  test(`a shared field wins over a later item when the first @graph item is ${shape}`, t => {
    for (const length of [10, 60000]) {
      const $ = toSharedBlock(
        'd'.repeat(length),
        [first, { name: 'Later item', sku: 'later' }],
        shared
      )
      t.is($jsonld('name')($), 'Shared')
      t.is($jsonld('sku')($), 'later')
    }
  })
}

test('a shared field wins when only a later @graph item has an integer key', t => {
  for (const length of [10, 60000]) {
    const $ = toSharedBlock('d'.repeat(length), [
      'first-is-a-string',
      { 1000: 0, name: 'Later item' }
    ])
    t.is($jsonld('name')($), 'Shared')
  }
})

test('the own field of a first @graph object wins over a shared one next to an integer key', t => {
  for (const length of [10, 60000]) {
    const $ = toSharedBlock(
      'd'.repeat(length),
      [{ name: 'First item' }, { name: 'Later item' }],
      { 1000: 0 }
    )
    t.is($jsonld('name')($), 'First item')
  }
})

for (const [name, blank] of Object.entries({
  'an empty string': '',
  null: null
})) {
  test(`a shared field blanked by ${name} in a first @graph object stays hidden next to an integer key`, t => {
    for (const [first, shared] of [
      [{ name: blank }, { 1000: 0 }],
      [{ name: blank, 1000: 0 }, {}]
    ]) {
      const $ = toSharedBlock('d', [first, { name: 'Later item' }], shared)
      t.is($jsonld('name')($), 'Later item')
    }
  })
}

test('a shared integer key wins over a later item', t => {
  const $ = toSharedBlock('d', [{}, { 1000: 'later' }], { 1000: 'shared' })
  t.is($jsonld('1000')($), 'shared')
})

test('a shared __proto__ key stays data in a first @graph object', t => {
  const json =
    '{"1000":0,"__proto__":{"name":"Injected"},"@graph":[{},{"name":"Later"}]}'
  const $ = cheerio.load(toHtml(json))
  const [first] = jsonld($)
  t.is(Object.getPrototypeOf(first), Object.prototype)
  t.true(Object.hasOwn(first, '__proto__'))
})

test('a shared integer key does not reserve slots in every first @graph item', t => {
  v8.setFlagsFromString('--expose-gc')
  const collectGarbage = vm.runInNewContext('gc')
  const heapUsed = () => {
    collectGarbage()
    collectGarbage()
    return process.memoryUsage().heapUsed
  }
  for (const [json, perBlock] of [
    ['{"1000":0,"@graph":[{}]}', 2],
    ['{"name":"s","@graph":[{"1000":0}]}', 2],
    ['{"1000":0,"@graph":[1]}', 3]
  ]) {
    const $ = cheerio.load(toHtml(json, 10000))
    const before = heapUsed()
    const items = jsonld($)
    t.true(heapUsed() - before < 60e6)
    t.is(items.length, 10000 * perBlock)
  }
})

test('a shared field is found when the first @graph item is not an object, next to an integer key', t => {
  for (const first of [null, 1, true]) {
    const $ = toSharedBlock('d', [first, { name: 'Later' }], { 1000: 0 })
    t.is($jsonld('name')($), 'Shared')
  }
})

test('a shared field written into a first @graph object is an ordinary property', t => {
  const $ = toSharedBlock('d', [{}], { 1000: 0 })
  const [first] = jsonld($)
  const ordinary = { writable: true, enumerable: true, configurable: true }
  t.deepEqual(Object.getOwnPropertyDescriptor(first, 'name'), {
    value: 'Shared',
    ...ordinary
  })
  t.deepEqual(Object.getOwnPropertyDescriptor(first, '1000'), {
    value: 0,
    ...ordinary,
    configurable: false
  })
})

test('a shared nested value wins over one of a first @graph object at any size', t => {
  for (const length of [10, 200000]) {
    for (const shared of [{}, { 1000: 0 }]) {
      const about = { sku: 'shared', text: 'x'.repeat(length) }
      const $ = toSharedBlock('d', [{ offers: { sku: 'first' } }], {
        about,
        ...shared
      })
      t.is($jsonld('sku')($), 'shared')
    }
  }
})

test('shared fields are not copied when only a later @graph item has an integer key', t => {
  const graph = [{}, {}, { 1000: 0 }]
  const json = JSON.stringify({ headline: 'shared', '@graph': graph })
  t.is(countCopies(cheerio.load(toHtml(json))), 2)
})

for (const [shape, first] of Object.entries({
  string: 'first-is-a-string',
  list: ['first-is-a-list'],
  object: {}
})) {
  test(`an empty shared field stays empty next to an integer key when the first @graph item is a ${shape}`, t => {
    const $ = toSharedBlock('d', [first, { about: { name: 'Nested' } }], {
      name: '',
      1000: 0
    })
    t.is($jsonld('name')($), '')
  })
}

test('a value nested in a first @graph list wins over a shared nested one next to an integer key', t => {
  const about = { sku: 'shared' }
  const $ = toSharedBlock('d', [[{ sku: 'first' }], {}], { about, 1000: 0 })
  t.is($jsonld('sku')($), 'first')
})

test('a first @graph object keeps the key order and values of a copy', t => {
  const shared = { name: 'Shared', url: 'shared', 1000: 0 }
  const first = { offers: 'first', url: 'first', 5: 0 }
  const json = JSON.stringify({ ...shared, '@graph': [first] })
  const [merged] = jsonld(cheerio.load(toHtml(json)))
  t.deepEqual(Object.entries(merged), Object.entries({ ...shared, ...first }))
})

const DEEPLY_NESTED = {
  objects: '{"a":'.repeat(20000) + '1' + '}'.repeat(20000),
  lists: '['.repeat(20000) + ']'.repeat(20000)
}

for (const [shape, deep] of Object.entries(DEEPLY_NESTED)) {
  for (const [kind, key] of Object.entries({ plain: 'a', integer: '1000' })) {
    test(`a later item is found past deeply nested shared ${shape} of a ${kind}-key block`, t => {
      const json = `{"${key}":0,"deep":${deep},"@graph":[{},{"sku":"later"}]}`
      t.is($jsonld('sku')(cheerio.load(toHtml(json))), 'later')
    })
  }
}

test('a shared value with more matches than a call takes arguments is searched', t => {
  const list = Array.from({ length: 300000 }, () => ({ sku: 'wide' }))
  const $ = toSharedBlock('d', [{}], { list, 1000: 0 })
  t.is($jsonld('sku')($), 'wide')
})
