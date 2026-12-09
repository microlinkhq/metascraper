type Options = {
  /**
   * Whether to return `datePublished` alongside `date`.
   * @default false
   */
  datePublished?: boolean,
  /**
   * Whether to return `dateModified` alongside `date`.
   * @default false
   */
  dateModified?: boolean
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
