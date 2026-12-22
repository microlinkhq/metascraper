# Contributing

## Rules Bundles

A rule bundle is the simplest way for extending **metascraper** functionality.

Rules bundles are a collection of HTML selectors around a determinate property.

## Writing Your Own Rules

### Get value from HTML

Every rule receives `htmlDom` (*cheerio*) and `url` as parameters inside an object:

```js
'use strict'

/**
 * A set of rules we want to declare under `metascraper-logo` namespace.
 *
**/
module.exports = () => {
  const rules = {
    logo: [
      // They receive as parameter:
      // - `htmlDom`: the cheerio HTML instance.
      // - `url`: The input URL used for extracting the content.
      ({ htmlDom: $, url }) => $('meta[property="og:logo"]').attr('content'),
      ({ htmlDom: $, url }) => $('meta[itemprop="logo"]').attr('content')
    ]
  }
  return rules
}
```

You can declare any logic you need in order to determine the output.

A set of rules under the same namespace runs in series and only the value returned by the first rule that outputs a [truthy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) value will be taken. So remember, the order is important!.

### Defining `test` function

You can associate a `test` function with your rule bundle:

```js
rules.test = ({ url }) => getVideoInfo(url).service === 'youtube'
```

The `test` function will receive the same arguments as a rule. This is useful for skipping all rules that doesn't target a specific URL.

A good practice is to use a memoize function to prevent unnecessary CPU cycles for a previously computed value:

```js
const { memoizeOne } = require('@metascraper/helpers')

const test = memoizeOne(url => getVideoInfo(url).service === 'youtube')

const rules = []
rules.test = ({ url }) => test(url)
```

### Defining `validate` function

Pass `validate` on the scrape call. It runs inside `findRule` after every rule produces a value, across all properties:

```js
const metadata = await metascraper({
  url,
  html,
  validate: async (value, { url }, debug) => {
    if (await isHostile(value)) {
      debug('validate:rejected', { value })
      return false
    }
    return true
  }
})
```

Returning a falsy value (or throwing) discards that candidate and `findRule` continues with the next rule. If every rule is rejected, the property is `null`.

Set `DEBUG=metascraper:find-rule` to see rejections.

### Defining `pkgName` property

Additionally you can define `pkgName` property associated with your rules:

```js
const { memoizeOne } = require('@metascraper/helpers')

const rules = []
rules.pkgName = 'metascraper-module'
```

This is using for printing debug logs, see debugging section to know how to use it.

## Debugging your Rules

In case you need to see what's happening under the hood, you can set `DEBUG='metascraper*'.

This is useful for verifying rule precedence and detecting slow rules.

## Testing your Rules

Since the order of the rules is important, testing it is also an important thing in order to be sure more popular rules are executed first over less popular rules.

Declare every package your tests load in the `devDependencies` of the package that owns the tests: `metascraper` and any sibling plugin as `"workspace:*"`. Load the package under test by relative path (`require('..')`), not by its own name. `pnpm lint` fails when a test loads a package its `package.json` does not declare. It reads `require('x')`, `import 'x'`, `import('x')`, `from 'x'`, and any string naming a workspace package. It does not count `require.resolve('x', { paths })`, which loads `x` from another package's location to share that package's instance.

### Writing Unitary Test

Just write some HTML markup and as many tests as you need in order to determine the rules are sorted correctly:

```js
/* test/unit/index.js */
const should = require('should')
const metascraper = require('metascraper')([
  // loading our rules!
  require('../..')()
])

describe('metascraper-logo', () => {
  it('creates an absolute favicon url if the logo is not present', async () => {
    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="ie=edge">
      <title>My Test Html</title>
      <meta property="og:logo" content="open graph value">
      <meta itemprop="logo" content="itemprop value">
    </head>
    <body>
    </body>
    </html>
    `
    const meta = await metascraper({ html, url })
    should(meta.log).be.equal('open graph value')
  })
})
```

### Writing Integration Tests

Although unit tests are a good start, the rules need to be evaluated in a real environment to demonstrate their effectiveness.

To do that, first you need to get some production HTML markup.

You can do that easily using the [Microlink HTML API](https://microlink.io/html), which returns the rendered HTML of any URL.

You can save the result into a file:

```
curl -fG https://api.microlink.io -d data.html.attr=html -d embed=html -d meta=false --data-urlencode url=https://metascraper.js.org -o index.html
```

Then use the file as html in your tests:

```js
/* test/integration/index.js */
const should = require('should')
const fs = require('fs')

const metascraper = require('metascraper')([
  // loading our rules!
  require('../..')()
])

describe('metascraper-logo', () => {
  it('it resolves logo value', async () => {
    const html = fs.readFileSync('index.html', 'utf-8')
    const meta = await metascraper({ html, url })
    should(meta.logo).be.equal('https://metascraper.js.org/static/logo.png')
  })
})
```

Cases that run the whole default bundle live in the private `metascraper-shared` package, under `packages/metascraper-shared/test/integration`. Each site has its own folder with `input.html`, `index.js` and `snapshots/`. Register a new folder in `helpers/cases.js`, and build the scraper with `createMetascraper` or `withoutPlugins` from `helpers/bundle.js`. The readability benchmark (`pnpm bench:accuracy`) reads the same cases.

## Website

[metascraper.js.org](https://metascraper.js.org) is served by GitHub Pages straight from the root of `master`: `index.html`, `CNAME`, `.nojekyll` and the `static/` folder. `index.html` is a [docsify](https://docsify.js.org) shell that renders `README.md` in the browser, along with the Markdown files it links to (this one and `benchmark/README.md`), so a change to any of them changes the website as soon as it lands on `master`.

Pages publishes the files as they are, with no build step (`.nojekyll` turns Jekyll off). That is why the website toolchain lives in the root `package.json` (`browser-sync`, `concurrently`, `cssnano`, `cssnano-preset-advanced`, `gulp`, `gulp-concat`, `gulp-postcss`, `gulp-uglify`, `postcss` and `postcss-focus`), and why its output, `static/main.min.js` and `static/style.min.css`, is committed.

- `pnpm dev` rebuilds `src/css` and `src/js` on change and serves the site locally.
- `pnpm build` writes the minified files to `static/`. Commit them with the source change, or the live site keeps the old ones. The toolchain versions float and no lockfile is committed, so a build can also rewrite output whose source you did not touch: read the `static/` diff before you commit it.

## Releases

CI publishes every package that changed since the last tag with `lerna publish`, at one shared version. That command selects the packages through `VersionCommand`, which reads `command.version.graphType`. `lerna.json` sets it to `dependencies`, so a release counts `dependencies` and `optionalDependencies`. A fix in `@metascraper/helpers` reaches every plugin, while the `devDependencies` that tests load (`metascraper` and sibling plugins) never trigger a release. Without that setting, a change to one plugin republishes every plugin whose tests load it.

`scripts/release-graph.test.mjs` (part of `pnpm lint`) builds lerna's graph from that setting and fails when a change would release a package that only tests the changed one.
