type Options = {
  /**
   * https://github.com/sindresorhus/got#documentation
   */
  gotOpts?: import('got', { with: { 'resolution-mode': 'import' } }).OptionsInit,
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
