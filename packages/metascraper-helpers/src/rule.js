'use strict'

const debug = require('debug-logfmt')('metascraper:find-rule')
const { get, invoke } = require('lodash')
const hasValues = require('has-values')

const { audio, image, logo, video } = require('./media')
const { author, description, lang, publisher, title } = require('./text')
const { date } = require('./date')
const { url } = require('./url')

const validator = {
  audio,
  author,
  date,
  description,
  image,
  lang,
  logo,
  publisher,
  title,
  url,
  video
}

const truthyTest = () => true

const has = value =>
  value !== undefined && !Number.isNaN(value) && hasValues(value)

const isValidValue = async (value, args) => {
  try {
    return await args.validate(value, args, debug)
  } catch (error) {
    debug('validate:error', {
      errorName: error?.name,
      errorMessage: error?.message
    })
    return false
  }
}

const findRule = async (rules, args = {}, propName) => {
  let index = 0
  let value
  let hasValue = false
  const validateArgs = args.validate ? { ...args, propName } : args

  while (!hasValue && index < rules.length) {
    const ruleIndex = index++
    const rule = rules[ruleIndex]
    try {
      const test = rule.test || truthyTest
      if (!test(args)) continue
      const duration = debug.duration()
      value = await rule(args)
      hasValue = has(value)
      const isRejected =
        hasValue && args.validate && !(await isValidValue(value, validateArgs))
      if (isRejected) {
        value = undefined
        hasValue = false
      }
      duration(
        `${rule.pkgName}:${propName}:${ruleIndex}:${hasValue}${
          isRejected ? ':rejected' : ''
        }`
      )
    } catch (error) {
      value = undefined
      debug('rule:error', {
        pkgName: rule?.pkgName,
        propName,
        index: ruleIndex,
        errorName: error?.name,
        errorMessage: error?.message
      })
    }
  }

  return value
}

const toRule =
  (mapper, opts) =>
    rule =>
      async ({ htmlDom, url }) => {
        const value = await rule(htmlDom, url)
        return mapper(value, { url, ...opts })
      }

const composeRule =
  rule =>
    ({ from, to = from, ...opts }) =>
      async ({ htmlDom, url }) => {
        const data = await rule(htmlDom, url)
        const value = get(data, from)
        return invoke(validator, to, value, { url, ...opts })
      }

module.exports = { composeRule, findRule, has, toRule, validator }
