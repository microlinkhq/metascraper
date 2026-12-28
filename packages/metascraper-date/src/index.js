'use strict'

const {
  $filter,
  $jsonld,
  $meta,
  $withinItemprop,
  $withinMeta,
  date,
  toRule
} = require('@metascraper/helpers')

const toDate = toRule(date)

const dateRules = () => {
  return [
    toDate($meta('date')),
    toDate($ => $withinItemprop($, '[itemprop*="date" i]').attr('content')),
    toDate($ => $withinItemprop($, '[itemprop*="date" i]').attr('title')),
    toDate($ =>
      $withinItemprop($, 'time[itemprop*="date" i]').attr('datetime')
    ),
    toDate($ => $('time[datetime]').attr('datetime')),
    toDate($ => $filter($, $('[class*="byline" i]'))),
    toDate($ => $filter($, $('[id*="date" i]'))),
    toDate($ => $filter($, $('[class*="date" i]'))),
    toDate($ => $filter($, $('[class*="time" i]')))
  ]
}

const datePublishedRules = () => {
  return [
    toDate($jsonld('datePublished')),
    toDate($jsonld('dateCreated')),
    toDate($ =>
      $withinMeta($, 'meta[property*="published_time" i]').attr('content')
    ),
    toDate($ =>
      $withinItemprop($, '[itemprop="datepublished" i]').attr('content')
    ),
    toDate($ =>
      $withinItemprop($, '[itemprop="datepublished" i]').attr('title')
    ),
    toDate($ => $filter($, $('[class*="publish" i]')))
  ]
}

const dateModifiedRules = () => {
  return [
    toDate($jsonld('dateModified')),
    toDate($ =>
      $withinMeta($, 'meta[property*="modified_time" i]').attr('content')
    ),
    toDate($ =>
      $withinItemprop($, '[itemprop*="datemodified" i]').attr('content')
    )
  ]
}

module.exports = ({ datePublished, dateModified } = {}) => {
  const rules = {
    date: dateModifiedRules().concat(datePublishedRules(), dateRules())
  }

  if (datePublished) {
    rules.datePublished = datePublishedRules()
  }

  if (dateModified) {
    rules.dateModified = dateModifiedRules()
  }

  rules.pkgName = 'metascraper-date'

  return rules
}
