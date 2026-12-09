'use strict'

const {
  $jsonld,
  $meta,
  author,
  date,
  description,
  getUrls,
  image,
  isUrlOnDomains,
  memoizeOne,
  title,
  toRule,
  url
} = require('@metascraper/helpers')

const toDescription = toRule(description)
const toAuthor = toRule(author)
const toImage = toRule(image)
const toTitle = toRule(title)
const toDate = toRule(date)
const toUrl = toRule(url)

const X_DOMAINS = ['twitter.com', 'x.com']

const USERNAME_REGEX = /^[A-Za-z0-9_]{1,15}$/

const RESERVED_ROUTES = new Set([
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
])

const LEGAL_PAGES = new Set(['privacy', 'tos'])

const test = memoizeOne(url => isUrlOnDomains(url, X_DOMAINS))

const getProfileUsername = url => {
  const [, username, page] = new URL(url).pathname.split('/')
  if (!USERNAME_REGEX.test(username)) return
  if (RESERVED_ROUTES.has(username.toLowerCase())) return
  if (LEGAL_PAGES.has(page?.toLowerCase())) return
  return username
}

const getAuthorName = memoizeOne(ogTitle =>
  ogTitle?.split(' on X:')[0].split(' (@')[0].trim()
)

module.exports = ({ resolveUrl = url => url } = {}) => {
  const rules = {
    author: [toAuthor($ => getAuthorName($meta('og:title')($)))],
    title: [
      toTitle(($, url) => {
        const username = getProfileUsername(url)
        if (!username) return
        const authorName = getAuthorName($meta('og:title')($))
        return authorName
          ? `${authorName} (@${username}) on X`
          : `@${username} on X`
      })
    ],
    url: [toUrl($ => $('link[rel="canonical"]').attr('href'))],
    description: [
      toDescription(async $ => {
        let description =
          $jsonld('mainEntity.description')($) || $meta('og:description')($)

        if (!description) {
          const ogTitle = $meta('og:title')($)
          if (ogTitle?.includes(' on X: "')) {
            description = ogTitle.split(' on X: "')[1].split('" / X')[0]
            const urls = getUrls(description)
            if (urls.length > 1) {
              const lastUrl = urls[urls.length - 1]
              if (description.endsWith(lastUrl)) {
                description = description.replace(lastUrl, '').trim()
              }
            }
          }
        }

        if (!description) return

        const urls = getUrls(description)
        const resolvedUrls = await Promise.all(
          urls.map(url =>
            Promise.resolve()
              .then(() => resolveUrl(url))
              .catch(() => url)
          )
        )

        for (const [index, url] of resolvedUrls.entries()) {
          const original = urls[index]
          description = description.replace(original, url)
        }

        return description
      })
    ],
    image: [
      toImage($ => {
        const imageUrl =
          $jsonld('mainEntity.image.contentUrl')($) ||
          $('video').attr('poster') ||
          /* embedded image from a post */
          $('[data-testid="tweetPhoto"] img').attr('src') ||
          /* embebbed image from a link */
          $('[data-testid="card.layoutLarge.media"] img').attr('src') ||
          $meta('og:image')($)

        return imageUrl?.endsWith('_200x200.jpg')
          ? imageUrl.replace('_200x200.jpg', '_400x400.jpg')
          : imageUrl
      })
    ],
    date: [
      toDate(($, url) => {
        const { pathname } = new URL(url)
        const parts = pathname.split('/')
        const username = parts[1].toLowerCase()
        const isStatus = parts[2] === 'status'

        if (isStatus) {
          const statusId = parts[3]
          return (
            $(`a[href*="/status/${statusId}"] time`).attr('datetime') ||
            $('article time').attr('datetime') ||
            $('time').attr('datetime')
          )
        }

        return $(`a[href*="/${username}/status/" i] time`)
          .get()
          .reduce((acc, el) => {
            const datetime = $(el).attr('datetime')
            if (datetime && (!acc || datetime > acc)) {
              acc = datetime
            }
            return acc
          }, undefined)
      })
    ],
    publisher: () => 'X'
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-x'

  return rules
}

module.exports.test = test
