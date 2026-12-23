/** Where article pictures may come from. next.config.ts refuses every other host. */
export const IMAGE_HOSTS = [
  'ichef.bbci.co.uk', 'i.guim.co.uk', 'image.cnbcfm.com', 'npr.brightspotcdn.com', 'media.npr.org',
  'techcrunch.com', 'cdn.sanity.io',
];

/** Publishers whose article pages the server may open. */
const PUBLISHERS = ['bbc.co.uk', 'bbc.com', 'theguardian.com', 'cnbc.com', 'npr.org', 'techcrunch.com', 'coindesk.com'];

const parse = (url: string) => {
  const parsed = URL.canParse(url) ? new URL(url) : null;
  return parsed?.protocol === 'https:' ? parsed.hostname : '';
};

export const isImageAllowed = (url: string) => IMAGE_HOSTS.includes(parse(url));
export const isPublisher = (url: string) => {
  const host = parse(url);
  return PUBLISHERS.some((name) => host === name || host.endsWith(`.${name}`));
};
/** TechCrunch only sends pictures to browsers, so these skip the image optimizer. */
export const loadsDirectly = (url: string) => parse(url) === 'techcrunch.com';
