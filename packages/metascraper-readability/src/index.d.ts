type Options = {
  readabilityOpts?: ConstructorParameters<typeof import('@mozilla/readability').Readability>[1],
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
