type Options = {
  filter?: (url: string) => boolean | string | undefined | Promise<boolean | string | undefined>
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
