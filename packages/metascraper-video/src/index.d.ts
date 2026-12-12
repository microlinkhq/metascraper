type IframeAttributes = {
  src: string
}

type Options = {
  getIframe?: (url: string, htmlDom: import('metascraper').RulesTestOptions['htmlDom'], iframeAttributes: IframeAttributes) => import('metascraper').RulesTestOptions['htmlDom'] | Promise<import('metascraper').RulesTestOptions['htmlDom']>;
  /**
   * Whether `video` may be a streaming playlist: an HLS `.m3u8`, DASH `.mpd`
   * or HDS `.f4m` manifest, or a URL with no media extension whose type ends
   * in `m3u8`. With `false`, each rule answers its first candidate that is a
   * video file and not a playlist.
   * @default true
   */
  playlists?: boolean;
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;
