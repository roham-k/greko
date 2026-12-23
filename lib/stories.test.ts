import { afterEach, expect, it, vi } from 'vitest';
import { parseFeed, type Article } from './feeds';
import { isImageAllowed, isPublisher } from './hosts';
import { getStories, readPage, rotateSectors } from './stories';

const article = (id: number, sector: string, more: Partial<Article> = {}): Article => ({
  title: `Story ${id}`, summary: '', url: `https://www.bbc.co.uk/news/${id}`, source: 'BBC', sector,
  publishedAt: '2026-12-22T11:00:00.000Z', ...more,
});
const page = (image: string, author: string) =>
  `<meta property="og:image" content="${image}"/><script type="application/ld+json">{"author":[{"name":"${author}"}]}</script>`;

afterEach(() => vi.unstubAllGlobals());

it('reads the picture and author of a feed item', () => {
  const [first, second] = parseFeed(`<rss><channel>
    <item><title>a</title><link>https://a.com/1</link><pubDate>Tue, 22 Dec 2026 06:00:00 -0500</pubDate>
      <dc:creator>Ana Faguy</dc:creator>
      <media:content width="140" url="https://i.guim.co.uk/s.jpg?width=140&amp;s=1"/>
      <media:content width="700" url="https://i.guim.co.uk/l.jpg?width=700&amp;s=2"/></item>
    <item><title>b</title><link>https://a.com/2</link><pubDate>Tue, 22 Dec 2026 06:00:00 -0500</pubDate>
      <media:thumbnail width="240" url="https://ichef.bbci.co.uk/ace/standard/240/x.jpg"/></item>
  </channel></rss>`, 'A', 'markets');
  expect(first).toMatchObject({ author: 'Ana Faguy', image: 'https://i.guim.co.uk/l.jpg?width=700&s=2' });
  expect(second.image).toBe('https://ichef.bbci.co.uk/ace/standard/1024/x.jpg');
});

it('reads an article page', () => {
  expect(readPage(page('https://image.cnbcfm.com/a.jpg?w=1&amp;h=2', 'Darla Mercado, CFP')))
    .toEqual({ image: 'https://image.cnbcfm.com/a.jpg?w=1&h=2', author: 'Darla Mercado' });
  expect(readPage('<script type="application/ld+json">{bad</script><meta name="author" content="Sarah Perez">'))
    .toEqual({ image: '', author: 'Sarah Perez' });
  expect(readPage(page('https://media.npr.org/facebook-default-wide.jpg', 'Joe Hill')).image).toBe('');
});

it('only trusts known hosts over https', () => {
  expect(isImageAllowed('https://i.guim.co.uk/a.jpg')).toBe(true);
  for (const url of ['http://i.guim.co.uk/a.jpg', 'https://evil.test/a.jpg', 'nonsense']) expect(isImageAllowed(url)).toBe(false);
  expect(isPublisher('https://www.npr.org/1')).toBe(true);
  for (const url of ['https://npr.org.evil.test/1', 'https://localhost/1', 'https://notnpr.org/1']) expect(isPublisher(url)).toBe(false);
});

it('takes turns between sectors', () => {
  const order = rotateSectors([article(1, 'a'), article(2, 'a'), article(3, 'b'), article(4, 'a'), article(5, 'b')]);
  expect(order.map((a) => a.title)).toEqual(['Story 1', 'Story 3', 'Story 2', 'Story 5', 'Story 4']);
});

it('needs a picture, prefers an author, and survives a page that fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const picture = 'https://ichef.bbci.co.uk/a.jpg';
  const pages: Record<string, () => Response> = {
    1: () => new Response(page('', 'No Picture')),
    2: () => new Response(page(picture, 'BBC News')),
    3: () => new Response(page(picture, 'Ana Faguy')),
    4: () => { throw new Error('offline'); },
  };
  vi.stubGlobal('fetch', async (url: string) => pages[url.split('/').pop()!]());
  const stories = await getStories([
    article(1, 'a'), article(2, 'b'), article(3, 'c'), article(4, 'd', { image: picture, author: 'From Feed' }),
  ], 3);
  expect(stories.map((s) => [s.title, s.author])).toEqual([
    ['Story 3', 'Ana Faguy'], ['Story 4', 'From Feed'], ['Story 2', undefined],
  ]);
});
