import { expectError } from 'tsd'
import metascraperDate = require('../../src')

metascraperDate()
metascraperDate({})
metascraperDate({ datePublished: true })
metascraperDate({ dateModified: true })
metascraperDate({ datePublished: false, dateModified: false })

expectError(metascraperDate({ datePublished: 'yes' }))
expectError(metascraperDate({ dateModified: 1 }))
expectError(metascraperDate({ dateCreated: true }))
