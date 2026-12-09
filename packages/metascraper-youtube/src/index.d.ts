type Options = {
  /**
   * Options passed to https://github.com/Kikobeats/reachable-url, which
   * forwards them to got 11: https://github.com/sindresorhus/got/tree/v11.8.6#options
   */
  gotOpts?: object,
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
