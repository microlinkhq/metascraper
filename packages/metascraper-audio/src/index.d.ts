type IframeAttributes = {
  src: string
}

type Options = {
  getIframe?: (url: string, htmlDom: import('cheerio').CheerioAPI, iframeAttributes: IframeAttributes) => import('cheerio').CheerioAPI | Promise<import('cheerio').CheerioAPI>;
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;

