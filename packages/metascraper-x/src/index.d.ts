type Options = {
  /**
   * Resolves a URL found in a post, such as a t.co link, into its final URL.
   * @default url => url
   */
  resolveUrl?: (url: string) => string | Promise<string>
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
