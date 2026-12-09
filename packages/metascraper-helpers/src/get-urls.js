'use strict'

const tlds = require('tlds')

const { IPV4, IPV6, LOCALHOST, PORT, pathPattern } = require('./url-regex')

const NO_MATCH = -1

const UNRESOLVED = 0

const TLD_END_OFFSET = 2

const DOT = 0x2e
const COLON = 0x3a
const HYPHEN = 0x2d
const UNDERSCORE = 0x5f
const LOWERCASE_BIT = 0x20
const FIRST_NON_ASCII = 0x80
const FIRST_NON_ASCII_LABEL_CHAR = 0xa1
const MAX_IPV4_OCTET_DIGITS = 3
const MAX_IPV6_GROUP_DIGITS = 4
const SCHEME_SEPARATOR = '://'
const PROTOCOL_RELATIVE = '//'
const WWW_LENGTH = 'www.'.length

const stickyRegExp = source => new RegExp(source, 'iy')

const LOCALHOST_REGEX = stickyRegExp(LOCALHOST)
const IPV4_REGEX = stickyRegExp(IPV4)
const IPV6_REGEX = stickyRegExp(IPV6)
const PORT_AND_PATH_REGEX = stickyRegExp(PORT + pathPattern({ parens: false }))

const stickyMatchEnd = (regex, input, index) => {
  regex.lastIndex = index
  return regex.test(input) ? regex.lastIndex : NO_MATCH
}

const isLetter = code => {
  const lowercase = code | LOWERCASE_BIT
  return lowercase >= 0x61 && lowercase <= 0x7a
}

const isDigit = code => code >= 0x30 && code <= 0x39

const isHexDigit = code => {
  const lowercase = code | LOWERCASE_BIT
  return isDigit(code) || (lowercase >= 0x61 && lowercase <= 0x66)
}

const isLabelChar = code =>
  isLetter(code) || isDigit(code) || code >= FIRST_NON_ASCII_LABEL_CHAR

const isHostChar = code =>
  isLabelChar(code) || code === HYPHEN || code === UNDERSCORE

const isDomainChar = code => isLabelChar(code) || code === HYPHEN

const isLetterL = code => (code | LOWERCASE_BIT) === 0x6c

const isLetterW = code => (code | LOWERCASE_BIT) === 0x77

const countLeading = (input, index, max, isMember) => {
  let count = 0
  while (count < max && isMember(input.charCodeAt(index + count))) count++
  return count
}

const couldStartIpv4 = (input, index) => {
  const digits = countLeading(input, index, MAX_IPV4_OCTET_DIGITS, isDigit)
  return digits > 0 && input.charCodeAt(index + digits) === DOT
}

const couldStartIpv6 = (input, index) => {
  const digits = countLeading(input, index, MAX_IPV6_GROUP_DIGITS, isHexDigit)
  return input.charCodeAt(index + digits) === COLON
}

const memberRunEnd = (input, run, index, isMember) => {
  if (index >= run.start && index < run.end) return run.end
  let end = index
  while (isMember(input.charCodeAt(end))) end++
  run.start = index
  run.end = end
  return end
}

const isLowercaseAsciiLetter = code => code >= 0x61 && code <= 0x7a

const ignoreCaseCanonical = code => {
  if (code < FIRST_NON_ASCII) {
    return isLowercaseAsciiLetter(code) ? code - LOWERCASE_BIT : code
  }
  const upper = String.fromCharCode(code).toUpperCase()
  return upper.length === 1 && upper.charCodeAt(0) >= FIRST_NON_ASCII
    ? upper.charCodeAt(0)
    : code
}

const createTldTrie = () => {
  const root = { children: new Map(), isTld: false }
  for (const tld of tlds) {
    let node = root
    for (let index = 0; index < tld.length; index++) {
      const code = ignoreCaseCanonical(tld.charCodeAt(index))
      if (!node.children.has(code)) {
        node.children.set(code, { children: new Map(), isTld: false })
      }
      node = node.children.get(code)
    }
    node.isTld = true
  }
  return root
}

const TLD_TRIE = createTldTrie()

class UrlScanner {
  constructor (input) {
    this.input = input
    this.letterRun = { start: 0, end: 0 }
    this.hostRun = { start: 0, end: 0 }
    this.schemeHost = { colon: NO_MATCH, end: NO_MATCH }
    this.tldEndByDot = undefined
  }

  code (index) {
    return this.input.charCodeAt(index)
  }

  findAll () {
    const urls = []
    let index = 0
    while (index < this.input.length) {
      const hostEnd = this.hostEndFrom(index)
      if (hostEnd === NO_MATCH) {
        index++
      } else {
        const end = stickyMatchEnd(PORT_AND_PATH_REGEX, this.input, hostEnd)
        urls.push(this.input.slice(index, end))
        index = end
      }
    }
    return urls
  }

  hostEndFrom (index) {
    const afterScheme = this.hostEndAfterScheme(index)
    if (afterScheme !== NO_MATCH) return afterScheme
    if (this.input.startsWith(PROTOCOL_RELATIVE, index)) {
      const afterSlashes = this.hostEnd(index + PROTOCOL_RELATIVE.length)
      if (afterSlashes !== NO_MATCH) return afterSlashes
    }
    const bare = this.hostEnd(index)
    if (bare !== NO_MATCH) return bare
    return this.startsWithWww(index)
      ? this.hostEnd(index + WWW_LENGTH)
      : NO_MATCH
  }

  hostEndAfterScheme (index) {
    if (!isLetter(this.code(index))) return NO_MATCH
    const colon = memberRunEnd(this.input, this.letterRun, index, isLetter)
    if (!this.input.startsWith(SCHEME_SEPARATOR, colon)) return NO_MATCH
    if (this.schemeHost.colon !== colon) {
      this.schemeHost.colon = colon
      this.schemeHost.end = this.hostEnd(colon + SCHEME_SEPARATOR.length)
    }
    return this.schemeHost.end
  }

  startsWithWww (index) {
    return (
      isLetterW(this.code(index)) &&
      isLetterW(this.code(index + 1)) &&
      isLetterW(this.code(index + 2)) &&
      this.code(index + 3) === DOT
    )
  }

  hostEnd (index) {
    if (isLetterL(this.code(index))) {
      const end = stickyMatchEnd(LOCALHOST_REGEX, this.input, index)
      if (end !== NO_MATCH) return end
    }
    if (couldStartIpv4(this.input, index)) {
      const end = stickyMatchEnd(IPV4_REGEX, this.input, index)
      if (end !== NO_MATCH) return end
    }
    if (couldStartIpv6(this.input, index)) {
      const end = stickyMatchEnd(IPV6_REGEX, this.input, index)
      if (end !== NO_MATCH) return end
    }
    return this.domainEnd(index)
  }

  domainEnd (index) {
    if (!isLabelChar(this.code(index))) return NO_MATCH
    const hostEnd = memberRunEnd(this.input, this.hostRun, index, isHostChar)
    if (this.code(hostEnd) !== DOT || !isLabelChar(this.code(hostEnd - 1))) {
      return NO_MATCH
    }
    return this.tldEndFromDeepestDot(hostEnd)
  }

  tldEndFromDeepestDot (firstDot) {
    const unresolvedDots = []
    let dot = firstDot
    let deeperEnd = NO_MATCH
    while (dot !== NO_MATCH) {
      const known = this.resolvedTldEnd(dot)
      if (known !== UNRESOLVED) {
        deeperEnd = known - TLD_END_OFFSET
        break
      }
      unresolvedDots.push(dot)
      dot = this.nextDomainDot(dot)
    }
    for (let index = unresolvedDots.length - 1; index >= 0; index--) {
      const unresolvedDot = unresolvedDots[index]
      if (deeperEnd === NO_MATCH) deeperEnd = this.tldEnd(unresolvedDot)
      this.tldEndByDot[unresolvedDot] = deeperEnd + TLD_END_OFFSET
    }
    return deeperEnd
  }

  resolvedTldEnd (dot) {
    if (this.tldEndByDot === undefined) {
      this.tldEndByDot = new Int32Array(this.input.length)
    }
    return this.tldEndByDot[dot]
  }

  nextDomainDot (dot) {
    const labelStart = dot + 1
    if (!isLabelChar(this.code(labelStart))) return NO_MATCH
    let labelEnd = labelStart
    while (isDomainChar(this.code(labelEnd))) labelEnd++
    return this.code(labelEnd) === DOT && isLabelChar(this.code(labelEnd - 1))
      ? labelEnd
      : NO_MATCH
  }

  tldEnd (dot) {
    let node = TLD_TRIE
    let end = NO_MATCH
    for (let index = dot + 1; ; index++) {
      node = node.children.get(ignoreCaseCanonical(this.code(index)))
      if (node === undefined) return end
      if (node.isTld) end = index + 1
    }
  }
}

const getUrls = input => new UrlScanner(String(input)).findAll()

module.exports = {
  ADDRESS_REGEXES: [LOCALHOST_REGEX, IPV4_REGEX, IPV6_REGEX],
  couldStartIpv4,
  couldStartIpv6,
  getUrls,
  ignoreCaseCanonical,
  isHostChar,
  isLabelChar,
  memberRunEnd
}
