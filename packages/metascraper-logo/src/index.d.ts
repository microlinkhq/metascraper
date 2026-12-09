type FilterVerdict = boolean | string | null | undefined

type Options = {
  filter?: (url: string) => FilterVerdict | Promise<FilterVerdict>
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
