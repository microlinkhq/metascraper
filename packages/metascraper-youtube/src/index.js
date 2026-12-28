'use strict'

const reachableUrl = require('reachable-url')
const getVideoId = require('get-video-id')
const pLocate = require('p-locate').default

const {
  $filter,
  $withinItemprop,
  author,
  date,
  isUrlOnDomains,
  memoizeOne,
  title,
  toRule
} = require('@metascraper/helpers')

const THUMBAILS_RESOLUTIONS = [
  'maxresdefault.jpg',
  'sddefault.jpg',
  'hqdefault.jpg',
  'mqdefault.jpg',
  'default.jpg'
]

const getThumbnailUrl = (id, gotOpts) => {
  const urls = THUMBAILS_RESOLUTIONS.map(
    res => `https://img.youtube.com/vi/${id}/${res}`
  )

  return pLocate(urls, async url =>
    reachableUrl.isReachable(await reachableUrl(url, gotOpts))
  )
}

const toAuthor = toRule(author)

const toDate = toRule(date)

const toTitle = toRule(title)

const YOUTUBE_DOMAINS = [
  'youtube.com',
  'youtu.be',
  'youtube-nocookie.com',
  'youtubekids.com',
  'youtube.googleapis.com',
  'i.ytimg.com'
]

const test = memoizeOne(url => isUrlOnDomains(url, YOUTUBE_DOMAINS))

module.exports = ({ gotOpts } = {}) => {
  const rules = {
    title: [toTitle($ => $('title:first').text().replace(' - YouTube', ''))],
    author: [
      toAuthor($ => $filter($, $('[class*="user-info" i]'))),
      toAuthor($ =>
        $withinItemprop($, '[itemprop="author"] [itemprop="name"]').attr(
          'content'
        )
      )
    ],
    date: [
      toDate($ =>
        $withinItemprop($, '[itemprop="uploadDate" i]').attr('content')
      )
    ],
    publisher: () => 'YouTube',
    image: [
      ({ url }) => {
        const { id } = getVideoId(url)
        return id && getThumbnailUrl(id, gotOpts)
      }
    ]
  }

  rules.test = ({ url }) => test(url)

  rules.pkgName = 'metascraper-youtube'

  return rules
}

module.exports.test = test
