'use strict'

const castArray = value => (Array.isArray(value) ? value : [value])

const withBundleMeta = (rule, test, pkgName) =>
  Object.assign(args => rule(args), {
    test: test || rule?.test,
    pkgName: pkgName || rule?.pkgName
  })

const BUNDLE_VALIDATE_ERROR =
  'A rule bundle cannot set `validate`: pass it to the scrape call instead, as metascraper({ url, html, validate })'

const bundleEntries = ({ test, pkgName, ...props }) => {
  if ('validate' in props) throw new TypeError(BUNDLE_VALIDATE_ERROR)
  return Object.entries(props).map(([propName, rules]) => [
    propName,
    castArray(rules).map(rule => withBundleMeta(rule, test, pkgName))
  ])
}

const loadRules = bundles => {
  const rulesByProp = Object.create(null)
  for (const bundle of bundles) {
    for (const [propName, rules] of bundleEntries(bundle)) {
      rulesByProp[propName] = (rulesByProp[propName] ?? []).concat(rules)
    }
  }
  return Object.entries(rulesByProp)
}

const mergeRules = (
  inlineBundles,
  baseRules,
  omitPropNames = new Set(),
  pickPropNames
) => {
  const hasPickProps = Boolean(pickPropNames && pickPropNames.size > 0)
  const hasOmittedProps = Boolean(omitPropNames && omitPropNames.size > 0)
  const hasInlineRules =
    Array.isArray(inlineBundles) && inlineBundles.length > 0

  if (!hasPickProps && !hasOmittedProps && !hasInlineRules) {
    return baseRules
  }

  const isIncluded = hasPickProps
    ? propName => pickPropNames.has(propName)
    : propName => !omitPropNames.has(propName)

  const rulesByProp = Object.create(null)
  for (const [propName, rules] of baseRules) {
    if (isIncluded(propName)) rulesByProp[propName] = rules
  }

  if (hasInlineRules) {
    for (const bundle of inlineBundles) {
      for (const [propName, rules] of bundleEntries(bundle)) {
        if (!isIncluded(propName)) continue
        rulesByProp[propName] = rules.concat(rulesByProp[propName] ?? [])
      }
    }
  }

  return Object.entries(rulesByProp)
}

module.exports = { mergeRules, loadRules }
