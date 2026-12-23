import { afterEach, describe, expect, it, vi } from 'vitest';
import { getNews, mergeArticles, parseFeed } from './feeds';
import { SECTOR_MARKS } from './marks';
import { SECTORS } from './sectors';

const item = (fields: string) => `<item>${fields}</item>`;
const feed = (...items: string[]) => `<rss><channel>${items.join('')}</channel></rss>`;
const DATE = '<pubDate>Tue, 22 Dec 2026 06:00:00 -0500</pubDate>';
const story = (n: number) => item(`<title>Story ${n}</title><link>https://a.com/${n}</link>${DATE}`);

afterEach(() => vi.unstubAllGlobals());

describe('parseFeed', () => {
  it('reads plain, CDATA and double-encoded text', () => {
    const [article] = parseFeed(
      feed(item(`<title><![CDATA[Rates &amp; jobs]]></title><link>https://a.com/1</link>
        <description>&lt;p&gt;It&amp;#8217;s &lt;b&gt;up&lt;/b&gt;.&lt;/p&gt;</description>${DATE}`)),
      'A', 'markets',
    );
    expect(article).toEqual({
      title: 'Rates & jobs', summary: 'It’s up.', url: 'https://a.com/1',
      source: 'A', sector: 'markets', publishedAt: '2026-12-22T11:00:00.000Z',
    });
  });

  it('drops items with an unsafe link, no title or no valid date', () => {
    expect(parseFeed(feed(
      item(`<title>x</title><link>javascript:alert(1)</link>${DATE}`),
      item(`<link>https://a.com/1</link>${DATE}`),
      item('<title>x</title><link>https://a.com/2</link><pubDate>soon</pubDate>'),
    ), 'A', 'markets')).toEqual([]);
  });

  it('shortens long summaries at a word', () => {
    const [article] = parseFeed(feed(item(
      `<title>x</title><link>https://a.com/1</link><description>${'word '.repeat(100)}</description>${DATE}`,
    )), 'A', 'markets');
    expect(article.summary).toMatch(/word…$/);
    expect(article.summary.length).toBeLessThanOrEqual(201);
  });

  it('handles an empty feed', () => expect(parseFeed(feed(), 'A', 'markets')).toEqual([]));
});

it('mergeArticles sorts newest first and removes repeated links', () => {
  const base = { title: 't', summary: '', source: 'A', sector: 'markets' };
  const merged = mergeArticles([
    { ...base, url: 'https://a.com/1', publishedAt: '2026-01-01T00:00:00.000Z' },
    { ...base, url: 'https://a.com/2', publishedAt: '2026-01-02T00:00:00.000Z' },
    { ...base, url: 'https://a.com/2?src=rss', publishedAt: '2026-01-01T00:00:00.000Z' },
  ]);
  expect(merged.map((a) => a.url)).toEqual(['https://a.com/2', 'https://a.com/1']);
});

it('getNews keeps working feeds when another one fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubGlobal('fetch', async (url: string) =>
    url.includes('bad') ? new Response('', { status: 500 }) : new Response(feed(story(1), story(2))));
  const news = await getNews([{ slug: 's', name: 'S', description: '', feeds: [
    { source: 'Good', url: 'https://good.test' }, { source: 'Bad', url: 'https://bad.test' },
  ] }]);
  expect(news.articles).toHaveLength(2);
  expect(news.unavailable).toEqual(['Bad']);
});

it('every sector has a mark', () => {
  expect(Object.keys(SECTOR_MARKS).sort()).toEqual(SECTORS.map((s) => s.slug).sort());
});
