'use strict'

const { memoizeOne: memoizeOneLib } = require('memoize-one')

const EqualityUrlAndHtmlDom = (newArgs, oldArgs) =>
  newArgs[0] === oldArgs[0] && newArgs[1] === oldArgs[1]

const EqualityFirstArgument = (newArgs, oldArgs) => newArgs[0] === oldArgs[0]

const memoizeOne = Object.assign((fn, isEqual) => memoizeOneLib(fn, isEqual), {
  EqualityUrlAndHtmlDom,
  EqualityFirstArgument
})

module.exports = { memoizeOne }
