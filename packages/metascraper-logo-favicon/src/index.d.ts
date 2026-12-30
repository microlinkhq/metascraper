type FaviconSize = Record<string, any> & {
  url: string,
  size: { width: number, height: number, square: boolean, priority: number }
}

type OptionsInit = import('got', { with: { 'resolution-mode': 'import' } }).OptionsInit

type GotOptions = Omit<OptionsInit, 'timeout' | 'retry'> & {
  timeout?: OptionsInit['timeout'] | number,
  retry?: OptionsInit['retry'] | number
}

type ResolveFaviconUrl = (faviconUrl: string, contentTypes: readonly string[] | undefined, gotOpts?: GotOptions) => Promise<import('got', { with: { 'resolution-mode': 'import' } }).Response<Buffer | string> | undefined>

type PickFnOptions = {
  resolveFaviconUrl: ResolveFaviconUrl,
  gotOpts?: GotOptions,
  pickBiggerSize: (sizes: FaviconSize[], options?: { resolveFaviconUrl?: ResolveFaviconUrl, gotOpts?: GotOptions }) => Promise<string | undefined>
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
   * https://github.com/Kikobeats/reachable-url#options
   */
  gotOpts?: GotOptions,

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
   * Returning `undefined` is cached as an absence. Throw when the URL could not be checked, and it is tried again.
   */
  resolveFaviconUrl?: ResolveFaviconUrl,

  /**
   * Enable favicon.ico using the root domain for subdomains
   * @default true
   */
  rootFavicon?: boolean | RegExp,
}

declare function rules(options?: Options): import('metascraper').Rules;
declare namespace rules {
  /**
   * The default `resolveFaviconUrl`, but it throws when the download failed.
   */
  const resolveFaviconUrlOrThrow: (faviconUrl: string, contentTypes?: readonly string[], gotOpts?: GotOptions) => ReturnType<ResolveFaviconUrl>
}
export = rules;


