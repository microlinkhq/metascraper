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

const DAY = '(?:0?[1-9]|[1-9]\\d)'

const MONTH = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?'

const MONTH_AFTER_DAY = `(?:-|/|\\s{0,3}(?:of)?\\s{0,3})${MONTH}`

const DAY_CONNECTOR =
  '[^\\S\\n]{0,3}' +
  '(?:[-–—/+&,]|to|until|through|till|and|' +
  '(?:bis|und|til|og)(?:[^\\S\\n]{1,3}(?:zum|am|den))?)' +
  '[^\\S\\n]{0,3}'

const MAX_DAYS_IN_MONTH = 31

// chrono-node reads "6. August 2009" as "August 2009", dropping the day.
const REGEX_DAY_DOT = new RegExp(
  `(?<!\\d[:.,：])\\b(${DAY})\\.` +
    `(?:((?:${MONTH_AFTER_DAY})?)` +
    `(?:${DAY_CONNECTOR}${DAY}\\.(?:${MONTH_AFTER_DAY})?){0,${MAX_DAYS_IN_MONTH}}?` +
    `${DAY_CONNECTOR}(${DAY})\\.)?` +
    `(?=${MONTH_AFTER_DAY}(?:-|/|,?\\s{0,3})\\d{4}(?!\\d))`,
  'gi'
)

const removeDayDot = (match, firstDay, firstMonth, lastDay) =>
  lastDay ? `${firstDay}${firstMonth} - ${lastDay}` : firstDay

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
  const text = value.replace(REGEX_DAY_DOT, removeDayDot)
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
