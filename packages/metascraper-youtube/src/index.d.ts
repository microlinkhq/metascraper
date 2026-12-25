type Options = {
  /**
   * Options passed to https://github.com/Kikobeats/reachable-url, which
   * forwards them to got 16: https://github.com/sindresorhus/got#documentation
   */
  gotOpts?: object,
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
