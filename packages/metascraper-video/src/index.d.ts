type IframeAttributes = {
  src: string
}

type Options = {
  getIframe?: (url: string, htmlDom: import('cheerio').CheerioAPI, iframeAttributes: IframeAttributes) => string;
  /**
   * Whether `video` may be an HLS `.m3u8` playlist. With `false`, a candidate
   * that resolves to one is skipped for the rule's next candidate.
   * @default true
   */
  playlists?: boolean;
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
