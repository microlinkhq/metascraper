type IframeAttributes = {
  src: string
}

type Options = {
  getIframe?: (url: string, htmlDom: import('metascraper').RulesTestOptions['htmlDom'], iframeAttributes: IframeAttributes) => import('metascraper').RulesTestOptions['htmlDom'] | Promise<import('metascraper').RulesTestOptions['htmlDom']>;
}

declare function rules(options?: Options): import('metascraper').Rules;
export = rules;

