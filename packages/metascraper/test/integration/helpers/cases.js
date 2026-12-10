'use strict'

const CASES = {
  acast: {
    url: 'https://play.acast.com/s/saywhytodrugs/caffeine',
    input: 'acast/input.html'
  },
  anandtech: {
    url: 'http://www.anandtech.com/show/11591/amd-launches-ryzen-pro-cpus-enhanced-security-longer-warranty-better-quality',
    input: 'anandtech/input.html'
  },
  arstechnica: {
    url: 'https://arstechnica.com/features/2017/06/youtube-changed-my-life-a-pair-of-original-videostars-ponder-a-life-lived-online',
    input: 'arstechnica/input.html'
  },
  astier: {
    url: 'https://anisse.astier.eu/awk-driven-iot.html',
    input: 'astier/input.html'
  },
  atlasobscura: {
    url: 'https://www.atlasobscura.com/articles/ikea-bowl-blanda-blank-fire',
    input: 'atlasobscura/input.html'
  },
  audiense: {
    url: 'https://audiense.com/twin-peaks-2017-using-the-social-data-audience-consumer-insights-to-create-the-next-big-tv-sensation',
    input: 'audiense/input.html'
  },
  bbc: {
    url: 'http://www.bbc.com/news/business-40504764',
    input: 'bbc/input.html'
  },
  belfusto: {
    url: 'https://www.belfusto.com/tendencia/ergowear/',
    input: 'belfusto/input.html'
  },
  bfi: {
    url: 'https://bfi.uchicago.edu/podcast/the-big-tech-threat/',
    input: 'bfi/input.html'
  },
  blogger: {
    url: 'https://blog.gardeviance.org/2024/02/a-good-enough-map.html',
    input: 'blogger/input.html'
  },
  bloomberg: {
    url: 'http://www.bloomberg.com/news/articles/2016-05-24/as-zenefits-stumbles-gusto-goes-head-on-by-selling-insurance',
    input: 'bloomberg/input.html'
  },
  bukvy: {
    url: 'https://bukvy.org/en/poroshenko-accuses-authorities-of-falsifying-sanctions-decree-supreme-court-demands-evidence-from-the-government/',
    input: 'bukvy/input.html'
  },
  'business-today': {
    url: 'http://www.businesstoday.in/magazine/features/hackerrank-helping-cos-hire-coding-champions-via-online-tests/story/232567.html',
    input: 'business-today/input.html'
  },
  cio: {
    url: 'https://www.cio.com/article/4049199/the-partnership-enabling-pegasystems-to-maximize-open-source-potential.html',
    input: 'cio/input.html'
  },
  cnet: {
    url: 'http://www.cnet.com/news/pebble-2-pebble-time-2-pebble-core-announced-coming-this-year-and-2017',
    input: 'cnet/input.html'
  },
  computerworld: {
    url: 'https://www.computerworld.com/article/4049928/top-ai-certifications-that-will-get-you-hired-and-promoted.html',
    input: 'computerworld/input.html'
  },
  crn: {
    url: 'http://www.crn.com/news/cloud/300080531/emc-world-sources-say-emc-will-target-aws-s3-with-new-easy-storage-connectivity-to-virtustream.htm',
    input: 'crn/input.html'
  },
  'economic-times': {
    url: 'http://economictimes.indiatimes.com/jobs/hackerrank-launches-job-search-platform-hackerrank-jobs/articleshow/50551900.cms',
    input: 'economic-times/input.html'
  },
  engadget: {
    url: 'https://www.engadget.com/2019/01/07/all-github-users-keep-code-private',
    input: 'engadget/input.html'
  },
  entrepreneur: {
    url: 'https://www.entrepreneur.com/article/275188',
    input: 'entrepreneur/input.html'
  },
  eweek: {
    url: 'https://www.eweek.com/artificial-intelligence/robotics-companies/',
    input: 'eweek/input.html'
  },
  'fast-company': {
    url: 'http://www.fastcompany.com/3060169/one-of-the-biggest-challenges-of-getting-funding-for-minority-owned-business',
    input: 'fast-company/input.html'
  },
  'financial-times': {
    url: 'http://www.ft.com/cms/s/2/796d1220-475e-11e5-af2f-4d6e0e5eda22.html',
    input: 'financial-times/input.html'
  },
  forbes: {
    url: 'http://www.forbes.com/sites/georgeanders/2015/09/30/facebook-veteran-grady-burnett-joins-hackerrank-as-coo',
    input: 'forbes/input.html'
  },
  fortune: {
    url: 'https://fortune.com/2015/10/05/hackerrank-recruiting-tool/',
    input: 'fortune/input.html'
  },
  github: {
    url: 'https://github.com/microlinkhq/microlink-core',
    input: 'github/input.html'
  },
  globenewswire: {
    url: 'https://www.globenewswire.com/news-release/2016/04/06/1300478/0/en/Segment-Launches-Sources-to-Unify-Siloed-Customer-Data-in-Minutes.html',
    input: 'globenewswire/input.html'
  },
  googleblog: {
    url: 'https://cloudplatform.googleblog.com/2016/09/Google-Cloud-Platform-sets-a-course-for-new-horizons.html',
    input: 'googleblog/input.html'
  },
  hola: {
    url: 'https://www.hola.com/us/celebrities/20240624701307/rauw-alejandro-bruna-marquezine-dreams-to-accomplish/',
    input: 'hola/input.html'
  },
  inc: {
    url: 'http://www.inc.com/jeremy-quittner/2016-30-under-30-neurensic.html',
    input: 'inc/input.html'
  },
  indiehackers: {
    url: 'https://www.indiehackers.com/podcast/032-peter-and-calvin-of-segment',
    input: 'indiehackers/input.html'
  },
  'information-week': {
    url: 'http://www.informationweek.com/cloud/microsoft-expands-global-connectivity-with-local-startups/d/d-id/1325645',
    input: 'information-week/input.html'
  },
  instagram: {
    url: 'https://www.instagram.com/p/BWUDBntl3_Z',
    input: 'instagram/input.html'
  },
  'cloud-pro': {
    url: 'https://www.itpro.com/business/leadership/dell-appoints-new-uk-channel-lead-amid-partner-program-revamp',
    input: 'itpro/input.html'
  },
  'jewish-business-news': {
    url: 'https://jewishbusinessnews.com/2016/01/20/israeli-startup-jfrog-raises-50-million-in-c-round/',
    input: 'jewish-business-news/input.html'
  },
  'lean-data': {
    url: 'http://www.leandatainc.com/account-based-sales-marketing/the-winds-of-change',
    input: 'lean-data/input.html'
  },
  learnnode: {
    url: 'https://learnnode.com',
    input: 'learnnode/input.html'
  },
  'linkedin (company)': {
    url: 'https://www.linkedin.com/company/10529043/',
    input: 'linkedin-company/input.html'
  },
  'linkedin (pulse)': {
    url: 'https://www.linkedin.com/pulse/how-can-ai-change-financial-services-consolidation-finai-ramya-joseph',
    input: 'linkedin-pulse/input.html'
  },
  'los-angeles-times': {
    url: 'http://www.latimes.com/business/technology/la-fi-tn-tech-downturn-20160429-story.html',
    input: 'los-angeles-times/input.html'
  },
  'mac-rumors': {
    url: 'https://www.macrumors.com/2016/05/24/apple-siri-sdk-amazon-echo-competitor/',
    input: 'mac-rumors/input.html'
  },
  'marketing-land': {
    url: 'http://marketingland.com/an-inside-look-at-the-upcoming-martech-conference-165927',
    input: 'marketing-land/input.html'
  },
  mashable: {
    url: 'https://mashable.com/article/dune-movie-hbo-review',
    input: 'mashable/input.html'
  },
  medium: {
    url: 'https://medium.com/webpack/webpack-3-official-release-15fd2dd8f07b',
    input: 'medium/input.html'
  },
  milanocittastato: {
    url: 'https://www.milanocittastato.it/',
    input: 'milanocittastato/input.html'
  },
  nbcnews: {
    url: 'https://www.nbcnews.com/news/us-news/no-charges-filed-against-kenosha-officers-jacob-blake-shooting-n1252739',
    input: 'nbcnews/input.html'
  },
  npr: {
    url: 'https://www.npr.org/2020/12/23/949764249/fork-the-government',
    input: 'npr/input.html'
  },
  'nytimes (article)': {
    url: 'https://www.nytimes.com/2017/07/03/smarter-living/how-to-see-what-the-internet-knows-about-you.html',
    input: 'nytimes/input/article.html'
  },
  'nytimes (opinion)': {
    url: 'https://www.nytimes.com/2020/11/19/opinion/sway-kara-swisher-raj-chetty.html',
    input: 'nytimes/input/opinion.html'
  },
  pikabu: {
    url: 'https://pikabu.ru/story/7_interesnyikh_nablyudeniy_o_pervoy_matritse_6758662',
    input: 'pikabu/input.html'
  },
  postplanner: {
    url: 'https://www.postplanner.com/get-more-likes-fans-facebook-page/',
    input: 'postplanner/input.html'
  },
  'pr-newswire': {
    url: 'https://www.prnewswire.com/news-releases/hackerrank--cybermedia-technologies-partner-to-help-close-the-stem-skills-gap-in-federal-government-300256929.html',
    input: 'pr-newswire/input.html'
  },
  qz: {
    url: 'https://qz.com/on/beyond-silicon-valley/',
    input: 'qz/input.html'
  },
  reactpodcast: {
    url: 'https://reactpodcast.com/episodes/117',
    input: 'reactpodcast/input.html'
  },
  recode: {
    url: 'http://www.recode.net/2016/4/24/11586366/capital-gains-medium-an-uber-rival-a-drone-hunter-and-other-companies',
    input: 'recode/input.html'
  },
  reuters: {
    url: 'http://www.reuters.com/article/us-venture-fundraising-idUSKCN0Y41DQ',
    input: 'reuters/input.html'
  },
  'san-francisco-chronicle': {
    url: 'https://www.sfchronicle.com/business/article/Nasdaq-center-in-SF-offers-free-classes-for-7338290.php',
    input: 'san-francisco-chronicle/input.html'
  },
  segment: {
    url: 'https://segment.com/blog/scaling-nsq',
    input: 'segment/input.html'
  },
  'segment-academy': {
    url: 'https://www.segment.com/academy/collecting-data/when-to-track-on-the-client-vs-server',
    input: 'segment-academy/input.html'
  },
  sfstandard: {
    url: 'https://sfstandard.com/2024/06/24/service-fee-restaurants-san-francisco/',
    input: 'sfstandard/input.html'
  },
  'silicon-angle': {
    url: 'http://siliconangle.com/blog/2016/05/16/circleci-receives-18-million-in-series-b-funding-round-with-scale-venture-partners',
    input: 'silicon-angle/input.html'
  },
  'silicon-beat': {
    url: 'http://www.siliconbeat.com/2016/04/19/time-come-woman',
    input: 'silicon-beat/input.html'
  },
  'silicon-valley-business-journal': {
    url: 'http://www.bizjournals.com/sanjose/blog/techflash/2016/05/security-startup-agari-raises-22m-to-protect.html',
    input: 'silicon-valley-business-journal/input.html'
  },
  'smitten-kitchen': {
    url: 'http://smittenkitchen.com/blog/2016/05/cucumber-yogurt-raita-salad',
    input: 'smitten-kitchen/input.html'
  },
  softwarefordays: {
    url: 'https://softwarefordays.com/post/resolving-the-fp-time-paradox/',
    input: 'softwarefordays/input.html'
  },
  'startup-grind': {
    url: 'https://www.startupgrind.com/blog/tech-funding-is-officialy-slowing-down-3-ways-to-survive-the-cooling',
    input: 'startup-grind/input.html'
  },
  stuff: {
    url: 'https://www.stuff.co.nz/manawatu-standard/news/300232751/orphee-mickalad-leading-palmerston-north-byelection',
    input: 'stuff/input.html'
  },
  substack: {
    url: 'https://simonsarris.substack.com/p/the-most-precious-resource-is-agency',
    input: 'substack/input.html'
  },
  techcrunch: {
    url: 'https://techcrunch.com/2016/01/12/hackerrank-jobs-takes-the-mystery-out-of-technical-recruiting/',
    input: 'techcrunch/input.html'
  },
  techmonitor: {
    url: 'https://techmonitor.ai/technology/ai-and-automation/us-ai-safety-institute-consortium',
    input: 'techmonitor/input.html'
  },
  teslahunt: {
    url: 'https://teslahunt.io/5YJSA7E49JF269238',
    input: 'teslahunt/input.html'
  },
  'the-boston-globe': {
    url: 'https://www.bostonglobe.com/business/2016/05/03/women-tech-band-together-track-diversity-after-hours/mWL9Pte1lx34HXMqXhEY4H/story.html',
    input: 'the-boston-globe/input.html'
  },
  'the-guardian': {
    url: 'http://www.theguardian.com/technology/2017/jul/03/facebook-track-browsing-history-california-lawsuit',
    input: 'the-guardian/input.html'
  },
  'the-register': {
    url: 'http://www.theregister.co.uk/2016/05/03/emc_world_virtustream_announcement',
    input: 'the-register/input.html'
  },
  'the-verge': {
    url: 'https://www.theverge.com/2016/5/24/11763836/apple-siri-speaker-amazon-echo-alexa-google-home-ai',
    input: 'the-verge/input.html'
  },
  theflip: {
    url: 'https://theflip.africa/podcast/digitizing-healthcare-helium-health-goke-olubusi/',
    input: 'theflip/input.html'
  },
  therams: {
    url: 'https://www.therams.com/news/cooper-kupp-being-present-best-version-of-himself-prepares-2024-season',
    input: 'therams/input.html'
  },
  'transistor.fm': {
    url: 'https://share.transistor.fm/e/70c487ed',
    input: 'transistor/input.html'
  },
  'x.com (tweet with gif)': {
    url: 'https://x.com/Kikobeats/status/880139124791029763',
    input: 'twitter-gif/input.html'
  },
  'x.com (tweet with image)': {
    url: 'https://x.com/UaSmart/status/934106870834454529',
    input: 'twitter-image/input.html'
  },
  'usa-today': {
    url: 'http://www.usatoday.com/story/news/2016/05/24/evening-news-roundup-tuesday/84846520',
    input: 'usa-today/input.html'
  },
  'venture-beat': {
    url: 'https://venturebeat.com/commerce/forter-raises-32-million-to-automate-retailers-battle-against-online-fraud/',
    input: 'venture-beat/input.html'
  },
  vice: {
    url: 'https://www.vice.com/en/article/kb77gv/google-wins-trial-against-oracle-saves-9-billion',
    input: 'vice/input.html'
  },
  vimeo: {
    url: 'https://vimeo.com/311983548',
    input: 'vimeo/input.html'
  },
  wikipedia: {
    url: 'https://en.wikipedia.org/wiki/Bob_Dylan',
    input: 'wikipedia/input.html'
  },
  wired: {
    url: 'https://www.wired.com/story/giant-antarctic-icebergs-and-crushing-existential-dread',
    input: 'wired/input.html'
  },
  wnycstudios: {
    url: 'https://www.wnycstudios.org/podcasts/radiolab/articles/wubi-effect',
    input: 'wnycstudios/input.html'
  },
  wsj: {
    url: 'http://www.wsj.com/articles/funding-snapshot-software-development-platform-circleci-raises-18m-1463398202',
    input: 'wsj/input.html'
  },
  'yahoo-news': {
    url: 'https://www.yahoo.com/news/justin-bieber-coldly-throws-fans-133800208.html',
    input: 'yahoo-news/input.html'
  },
  yandex: {
    url: 'https://yandex.ru/',
    input: 'yandex/input.html'
  },
  zdnet: {
    url: 'http://www.zdnet.com/article/email-security-startup-agari-raises-22-million-to-help-enterprises-fight-phishing-attacks',
    input: 'zdnet/input.html'
  }
}

const getCase = name => {
  const testCase = CASES[name]
  if (!testCase) throw new Error(`Unknown integration case: ${name}`)
  return testCase
}

module.exports = { CASES, getCase }
