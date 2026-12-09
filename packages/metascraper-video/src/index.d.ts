type IframeAttributes = {
  src: string
}

type Options = {
  getIframe?: (url: string, htmlDom: import('cheerio').CheerioAPI, iframeAttributes: IframeAttributes) => string;
  /**
   * Whether `video` may be an HLS `.m3u8` playlist. With `false`, each rule
   * answers its first candidate that is a video file and not a playlist.
   * @default true
   */
  playlists?: boolean;
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
