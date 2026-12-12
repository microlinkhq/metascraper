type FaviconSize = Record<string, any> & {
  url: string,
  size: { width: number, height: number, square: boolean, priority: number }
}

type ResolveFaviconUrl = (faviconUrl: string, contentTypes: readonly string[] | undefined, gotOpts?: import('@kikobeats/got').Options) => Promise<import('@kikobeats/got').Response<string> | undefined>

type PickFnOptions = {
  resolveFaviconUrl: ResolveFaviconUrl,
  gotOpts?: import('@kikobeats/got').Options,
  pickBiggerSize: (sizes: FaviconSize[], options?: { resolveFaviconUrl?: ResolveFaviconUrl, gotOpts?: import('@kikobeats/got').Options }) => Promise<string | undefined>
}

type Options = {
  /**
   * Enable favicon.ico detection
   * @default true
   */
  favicon?: boolean,

  /**
   * Enable retrieve logo from Google API.
   * @default true
   */
  google?: boolean,

  /**
   * https://github.com/sindresorhus/got#options
   */
  gotOpts?: import('@kikobeats/got').Options,

  /**
   * https://github.com/microlinkhq/keyv/tree/master/packages/memoize#keyvoptions
   */
  keyvOpts?: Parameters<typeof import('@keyvhq/memoize')>[1],

  /**
   * The function to pick the favicon from the list of favicons.
   */
  pickFn?: (sizes: FaviconSize[], options: PickFnOptions) => string | undefined | Promise<string | undefined>,

  /**
   * It will be used to determine if a favicon URL is valid.
   */
  resolveFaviconUrl?: ResolveFaviconUrl,

  /**
   * Enable favicon.ico using the root domain for subdomains
   * @default true
   */
  rootFavicon?: boolean | RegExp,
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;


