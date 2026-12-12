type Options = {
  /**
   * https://github.com/sindresorhus/got#options
   */
  gotOpts?: import('@kikobeats/got').Options,
  /**
   * https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions
   */
  keyvOpts?: Parameters<typeof import('@keyvhq/memoize')>[1],
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
