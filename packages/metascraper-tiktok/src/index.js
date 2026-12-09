'use strict'

const {
  $meta,
  author,
  date,
  description,
  image,
  isUrlOnDomains,
  memoizeOne,
  title,
  toRule
} = require('@metascraper/helpers')

const toAuthor = toRule(author)
const toDate = toRule(date)
const toDescription = toRule(description)
const toImage = toRule(image)
const toTitle = toRule(title)

const TIKTOK_DOMAINS = ['tiktok.com']

const test = memoizeOne(url => isUrlOnDomains(url, TIKTOK_DOMAINS))

// Assumes a valid TikTok Snowflake-style video ID
const getTimestampFromId = id => {
  const timestamp = Number(BigInt(id) >> 32n)
  return new Date(timestamp * 1000).toISOString()
}

const getScope = memoizeOne($ => {
  const content = $('script[id="__UNIVERSAL_DATA_FOR_REHYDRATION__"]').text()
  if (!content) return
  try {
    return JSON.parse(content).__DEFAULT_SCOPE__
  } catch {}
})

const getVideo = $ => getScope($)?.['webapp.video-detail']?.itemInfo?.itemStruct

const getUser = $ => getScope($)?.['webapp.user-detail']?.userInfo?.user

const getAuthorAndUsername = memoizeOne((url, $) => {
  const video = getVideo($)
  const user = video?.author || getUser($)
  if (user?.nickname) {
    return { authorName: user.nickname, username: user.uniqueId }
  }
  const ogTitle = $meta('og:title')($)
  const authorName = ogTitle
    ?.split(' on TikTok')[0]
    ?.split(' (@')[0]
    ?.split(' | TikTok')[0]
    ?.trim()
  const username = url.split('@')[1]?.split('/')[0]
  return { authorName, username }
}, memoizeOne.EqualityUrlAndHtmlDom)

module.exports = () => {
  const rules = {
    author: [
      toAuthor(($, url) => {
        const { authorName } = getAuthorAndUsername(url, $)
        return authorName
      })
    ],
    title: [
      toTitle(($, url) => {
        const { authorName, username } = getAuthorAndUsername(url, $)
        return authorName && username
          ? `${authorName} (@${username}) on TikTok`
          : authorName
      })
    ],
    description: [toDescription($ => getVideo($)?.desc)],
    image: [
      toImage($ => getVideo($)?.video?.originCover),
      toImage($ => getVideo($)?.video?.cover),
      toImage($ => getUser($)?.avatarLarger)
    ],
    publisher: () => 'TikTok',
    date: [
      toDate((_, url) => {
        const id = url.split('/video/')[1]?.split('?')[0]
        if (!id || !/^\d+$/.test(id)) return
        return getTimestampFromId(id)
      }),
      toDate($ => {
        const createTime = getVideo($)?.createTime ?? getUser($)?.createTime
        return createTime
          ? new Date(createTime * 1000).toISOString()
          : undefined
      })
    ]
  }

  rules.test = ({ url }) => test(url)
  rules.pkgName = 'metascraper-tiktok'

  return rules
}

module.exports.test = test
