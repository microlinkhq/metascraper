'use strict'

const {
  $jsonld,
  $meta,
  image,
  memoizeOne,
  author,
  toRule,
  isUrlOnDomains
} = require('@metascraper/helpers')

const toImage = toRule(image)
const toAuthor = toRule(author)

const BLUESKY_DOMAINS = ['bsky.app']

const test = memoizeOne(url => isUrlOnDomains(url, BLUESKY_DOMAINS))

const getHandle = url => new URL(url).pathname.split('/')[2]

module.exports = () => {
  const rules = {
    image: [
      toImage(($, url) =>
        $(
          `[data-testid="postThreadItem-by-${getHandle(
            url
          )}"] img[src*="feed_thumbnail"]`
        ).attr('src')
      ),
      toImage($jsonld('mainEntity.image')),
      toImage($meta('og:image'))
    ],
    author: [
      toAuthor($jsonld('author.name')),
      toAuthor($jsonld('mainEntity.name'))
    ],
    publisher: () => 'Bluesky'
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-bluesky'

  return rules
}

module.exports.test = test
