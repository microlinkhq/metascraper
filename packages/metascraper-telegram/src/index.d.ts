type Options = {
  /**
   * https://github.com/sindresorhus/got#documentation
   */
  gotOpts?: import('got', { with: { 'resolution-mode': 'import' } }).OptionsInit,
  /**
   * https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions
   */
  keyvOpts?: Parameters<typeof import('@keyvhq/memoize')>[1],
  /**
   * Custom iframe resolver, useful for testing.
   */
  getIframe?: (
    url: string,
    htmlDom: import('metascraper').RulesTestOptions['htmlDom']
  ) => Promise<string> | string,
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
