type Options = {
  /**
   * The directory where the youtube-dl binary will be downloaded.
   * @default undefined
   */
  cacheDir?: string;
  /**
   * Whether to get the proxy from the environment variable.
   * @default false
   */
  getProxy?: boolean;
  /**
   * The timeout in milliseconds.
   * @default 30000
   */
  timeout?: number;
  /**
   * The number of retries.
   * @default 2
   */
  retry?: number;
  run?: (
    url: string,
    flags: import('youtube-dl-exec').Flags,
    opts: { timeout: number }
  ) => Promise<unknown>;
  /**
   * Whether `audio` and `video` may be a streaming playlist (HLS, DASH, HDS,
   * or any format not fetched over plain `http`/`https`). With `true`, `audio`
   * ranks playlists and files together by bitrate, and `video` picks the best
   * MP4 served from an `https` URL that is not an `.m3u8` or `.mpd` manifest,
   * whatever protocol yt-dlp reports for it, falling back to the stream
   * manifest only when none matches.
   * With `false`, both are picked only among plain files.
   * @default true
   */
  playlists?: boolean;
  /**
   * The options to pass to https://github.com/sindresorhus/got#options
   * @default {}
   */
  gotOpts: import('got').Options;
} & import('youtube-dl-exec').Flags;

declare function rules(options?: Options): import('metascraper').Rules
export = rules;
