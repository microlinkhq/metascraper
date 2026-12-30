'use strict'

const condenseWhitespace = require('condense-whitespace').default
const { isDate, isNumber, isString, toString } = require('lodash')
const chrono = require('chrono-node')
const isIso = require('isostring')

// chrono-node collects every date in its input before returning the first one,
// which grows faster than linearly with the length of the input. A long line is
// read in windows instead, and the first date that starts inside a window is
// the answer. Each window is parsed together with the whole window before it
// and a little of the one after, so chrono sees the real text on both sides of
// the window: what it reads before a date (a word boundary, a slash, a leading
// "in") and the end of a date that crosses into the next window.
const CHRONO_WINDOW = 2048

const CHRONO_OVERLAP = 256

const NANOSECONDS_MAGNITUDE = 1e16

const MICROSECONDS_MAGNITUDE = 1e14

const MILLISECONDS_MAGNITUDE = 1e11

const NANOSECONDS_PER_MILLISECOND = 1e6

const MICROSECONDS_PER_MILLISECOND = 1e3

const MILLISECONDS_PER_SECOND = 1e3

const DATE_COMPONENTS = ['day', 'weekday', 'month', 'year']

const REGEX_THIS = /\bthis\b/i

const DAY = '(?:0?[1-9]|[12]\\d|3[01])'

const MONTH = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?'

const SPACE = '[^\\S\\n]?'

const MONTH_AFTER_DAY = `(?:-|/|${SPACE}(?:of${SPACE})?)${MONTH}`

const CONNECTOR_WORD =
  '(?:to|until|through|till|and|or|' +
  '(?:bis|und|til|og)(?:[^\\S\\n](?:zum|am|den))?)'

const DAY_CONNECTOR = `${SPACE}(?:[-–—/+&,]|${CONNECTOR_WORD})${SPACE}`

const MAX_DAYS_IN_MONTH = 31

const REGEX_MONTH_AFTER_DAY = new RegExp(MONTH_AFTER_DAY, 'i')

const NOT_AFTER_TIME = '(?<!\\d[:.,：])\\b'

const WORD_AFTER_DATE = `(?:${CONNECTOR_WORD}|at|by|from|in|on|um|kl)\\b`

const VERB_OR_NAME = `${SPACE}(?:may|jan|mar)[^\\S\\n](?!${WORD_AFTER_DATE})[a-z]`

const FIVE_DIGITS_AFTER_MONTH = `${MONTH_AFTER_DAY}(?:-|/|,?${SPACE})\\d{5}`

const ORDINAL_DAY = `${DAY}(?:st|nd|rd|th)?`

const NOT_A_YEAR = `(?:[1-9]|${DAY}(?:st|nd|rd|th)|${DAY}(?=[-–]\\d))`

const DAY_AFTER_MONTH = `${MONTH_AFTER_DAY}${SPACE}${NOT_A_YEAR}(?![\\d:]|${SPACE}[ap]\\.?m\\b)`

const DAY_WITHOUT_DOT = `${DAY_CONNECTOR}${ORDINAL_DAY}${MONTH_AFTER_DAY}`

const REGEX_DOT_AFTER_OTHER_NUMBER = new RegExp(
  '(?<=\\d)(?:' +
    `(?<!${NOT_AFTER_TIME}${DAY})\\.(?=(?:${DAY_CONNECTOR}${DAY}\\.)?${MONTH_AFTER_DAY})|` +
    `\\.(?=${VERB_OR_NAME}|${FIVE_DIGITS_AFTER_MONTH}|` +
    `${DAY_AFTER_MONTH}|${DAY_WITHOUT_DOT})` +
    ')',
  'gi'
)

const REGEX_DAYS_WITH_DOT = new RegExp(
  `${NOT_AFTER_TIME}(${DAY})\\.` +
    `(?:${MONTH_AFTER_DAY})?` +
    `(?:${DAY_CONNECTOR}${DAY}\\.(?:${MONTH_AFTER_DAY})?){0,${MAX_DAYS_IN_MONTH}}` +
    `${DAY_CONNECTOR}(${DAY})\\.(?=${MONTH_AFTER_DAY})`,
  'gi'
)

const toDayRange = (match, firstDay, lastDay) => {
  const [firstMonth = ''] = match.match(REGEX_MONTH_AFTER_DAY) ?? []
  return `${firstDay}${firstMonth} - ${lastDay}`
}

// chrono-node reads the number in "10:30. May 2021" or "2. May I ask" as a day.
// A comma prevents that, and still joins a time to the date after it.
const normalizeDayDots = text =>
  text
    .replace(REGEX_DOT_AFTER_OTHER_NUMBER, ',')
    .replace(REGEX_DAYS_WITH_DOT, toDayRange)

// chrono-node fills what a text doesn't say from the clock, so a time on its
// own ("5:11 AM", "9:00 - 18:00") would be read as today at that time.
const isTimeOnly = ({ start, end, text }) =>
  start.isCertain('hour') &&
  !REGEX_THIS.test(text) &&
  !DATE_COMPONENTS.some(
    component => start.isCertain(component) || end?.isCertain(component)
  )

const parseFirstDate = (text, allowTimeOnly) => {
  for (let start = 0; start < text.length; start += CHRONO_WINDOW) {
    const chunkStart = Math.max(0, start - CHRONO_WINDOW)
    const windowStart = start - chunkStart
    const result = chrono
      .parse(text.slice(chunkStart, start + CHRONO_WINDOW + CHRONO_OVERLAP))
      .find(
        result =>
          result.index >= windowStart &&
          result.index < windowStart + CHRONO_WINDOW &&
          (allowTimeOnly || !isTimeOnly(result))
      )
    if (result) return result.start.date()
  }
  return null
}

const getISODate = date =>
  date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined

const timestampToMilliseconds = value => {
  const magnitude = Math.abs(value)
  if (magnitude >= NANOSECONDS_MAGNITUDE) {
    return Math.floor(value / NANOSECONDS_PER_MILLISECOND)
  }
  if (magnitude >= MICROSECONDS_MAGNITUDE) {
    return Math.floor(value / MICROSECONDS_PER_MILLISECOND)
  }
  if (magnitude < MILLISECONDS_MAGNITUDE) {
    return value * MILLISECONDS_PER_SECOND
  }
  return value
}

const parseFirstDateByLine = (value, allowTimeOnly) => {
  const text = normalizeDayDots(value)
  for (const line of text.split('\n').filter(Boolean)) {
    const isoDate = getISODate(parseFirstDate(line, allowTimeOnly))
    if (isoDate) return isoDate
  }
}

const date = (value, opts) => {
  if (isDate(value)) return value.toISOString()
  if (!(isString(value) || isNumber(value))) return
  if (isString(value)) value = condenseWhitespace(value)

  // convert isodates to restringify, because sometimes they are truncated
  if (isIso(value)) return new Date(value).toISOString()

  if (/^\d{4}$/.test(value)) return new Date(toString(value)).toISOString()

  return isString(value)
    ? parseFirstDateByLine(value, opts?.allowTimeOnly)
    : getISODate(new Date(timestampToMilliseconds(value)))
}

module.exports = { date }
