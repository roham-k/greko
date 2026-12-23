import { XMLParser } from 'fast-xml-parser';
import type { Feed, Sector } from './sectors';

export type Article = {
  title: string;
  summary: string;
  url: string;
  source: string;
  sector: string;
  publishedAt: string;
  /** Not every feed has these. lib/stories.ts reads the missing ones from the article page. */
  image?: string;
  author?: string;
};

export type News = { articles: Article[]; unavailable: string[] };

const REVALIDATE_SECONDS = 600;
const TIMEOUT_MS = 8000;
const SUMMARY_LENGTH = 200;

// Entities are decoded in toText, so a hostile feed cannot make the parser expand them.
const parser = new XMLParser({
  processEntities: false, parseTagValue: false, ignoreAttributes: false, attributeNamePrefix: '@',
});

const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…',
};

function decode(text: string) {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (whole, code: string) => {
    if (code[0] !== '#') return NAMED[code] ?? whole;
    const point = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : whole;
  });
}

type Node = Record<string, unknown>;
const isNode = (value: unknown): value is Node => typeof value === 'object' && value !== null;

export function toText(value: unknown): string {
  if (isNode(value)) return toText(value['#text']); // A tag that also has attributes.
  if (typeof value !== 'string') return '';
  const withoutTags = decode(value).replace(/<[^>]*>/g, ' ');
  return decode(withoutTags).replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').trim();
}

/** The widest picture of an item. The BBC lists a small one, but keeps larger ones at the same address. */
function findImage(item: Node) {
  const media = [item['media:content'], item['media:thumbnail']].flat().filter(isNode);
  const widest = media.sort((a, b) => Number(b['@width'] ?? 0) - Number(a['@width'] ?? 0))[0];
  return toText(widest?.['@url']).replace('/standard/240/', '/standard/1024/') || undefined;
}

function shorten(text: string) {
  if (text.length <= SUMMARY_LENGTH) return text;
  const cut = text.slice(0, SUMMARY_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s.,;:]+$/, '')}…`;
}

export function parseFeed(xml: string, source: string, sector: string): Article[] {
  const items = parser.parse(xml)?.rss?.channel?.item ?? [];
  return (Array.isArray(items) ? items : [items]).flatMap((item): Article[] => {
    const title = toText(item.title);
    const url = toText(item.link);
    const published = new Date(toText(item.pubDate));
    if (!title || !/^https?:\/\//i.test(url) || Number.isNaN(published.getTime())) return [];
    return [{
      title,
      url,
      source,
      sector,
      summary: shorten(toText(item.description)),
      publishedAt: published.toISOString(),
      image: findImage(item),
      author: toText([item['dc:creator']].flat()[0]) || undefined,
    }];
  });
}

/** Newest first, one entry per link. */
export function mergeArticles(articles: Article[]) {
  const sorted = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const seen = new Set<string>();
  return sorted.filter(({ url }) => {
    const key = url.split(/[?#]/)[0];
    return !seen.has(key) && seen.add(key);
  });
}

async function fetchFeed(feed: Feed, sector: string) {
  const response = await fetch(feed.url, {
    headers: { 'User-Agent': 'greko/0.1' },
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`${feed.url} returned ${response.status}`);
  return parseFeed(await response.text(), feed.source, sector);
}

export async function getNews(sectors: Sector[]): Promise<News> {
  const requests = sectors.flatMap((s) => s.feeds.map((feed) => ({ feed, sector: s.slug })));
  const results = await Promise.allSettled(requests.map((r) => fetchFeed(r.feed, r.sector)));
  const unavailable = new Set<string>();
  const articles = results.flatMap((result, i) => {
    if (result.status === 'fulfilled') return result.value;
    console.error('Feed failed:', requests[i].feed.url, result.reason);
    unavailable.add(requests[i].feed.source);
    return [];
  });
  return { articles: mergeArticles(articles), unavailable: [...unavailable] };
}
