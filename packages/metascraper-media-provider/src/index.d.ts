type Arguments = {
  url: string;
  flags: import('youtube-dl-exec').Flags;
};

type Options = {
  /**
   * Ignored: nothing reads it.
   * @deprecated
   */
  cacheDir?: string;
  /**
   * Ignored: nothing reads it. Set a proxy from `args` instead.
   * @deprecated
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
  /**
   * Returns the URL and the youtube-dl flags of each attempt.
   * @default ({ url, flags }) => ({ url, flags })
   */
  args?: (input: {
    url: string;
    flags: import('youtube-dl-exec').Flags;
    retryCount: number;
  }) => Arguments | Promise<Arguments>;
  run?: (
    url: string,
    flags: import('youtube-dl-exec').Flags,
    opts: import('child_process').SpawnOptions & { timeout: number }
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
   * Ignored: no request reads it.
   * @deprecated
   */
  gotOpts?: object;
} & import('child_process').SpawnOptions;

declare function rules(options?: Options): import('metascraper').Rules
export = rules;
