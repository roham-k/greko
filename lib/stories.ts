import { toText, type Article } from './feeds';
import { isImageAllowed, isPublisher } from './hosts';

/** An article with a picture, ready for a card. */
export type Story = Article & { image: string };

const DAY_SECONDS = 86_400;
const TIMEOUT_MS = 6000;
/** Spare articles to read, because some pages have no picture of their own. */
const SPARE = 8;

type Person = { name?: unknown };
type Data = { '@graph'?: Data[]; author?: Person | Person[] };

/** Names from the structured data that publishers add for search engines. */
function findAuthors(html: string) {
  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs)) {
    try {
      const data = [JSON.parse(json) as Data | Data[]].flat().flatMap((d) => [d, ...(d?.['@graph'] ?? [])]);
      const names = data.flatMap((d) => d?.author ?? []).map((person) => toText(person.name)).filter(Boolean);
      if (names.length > 0) return [...new Set(names)];
    } catch {
      // Not valid JSON. The next block may be.
    }
  }
  return [];
}

function findMeta(html: string, key: string) {
  const tag = html.match(new RegExp(`<meta[^>]*(?:property|name)="${key}"[^>]*>`))?.[0];
  return toText(tag?.match(/content="([^"]*)"/)?.[1]);
}

/** "Ana Faguy, CFA" and "Joe Hill in Washington" become plain names. Two names at most. */
const toByline = (names: string[]) =>
  names.slice(0, 2).map((name) => name.split(/, | in /)[0].trim()).join(' and ');

/** Picture and author from the page of an article. */
export function readPage(html: string) {
  const image = findMeta(html, 'og:image');
  const names = findAuthors(html);
  return {
    // NPR sends its logo when a story has no picture.
    image: image.includes('facebook-default') ? '' : image,
    author: toByline(names.length > 0 ? names : [findMeta(html, 'author')]),
  };
}

/** Fills in what the feed left out. Falls back to the feed when the page cannot be read. */
export async function addDetails(article: Article): Promise<Article> {
  let page = { image: '', author: '' };
  if (isPublisher(article.url)) {
    try {
      const response = await fetch(article.url, {
        headers: { 'User-Agent': 'greko/0.1' },
        next: { revalidate: DAY_SECONDS },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok) page = readPage(await response.text());
    } catch (error) {
      console.error('Article page failed:', article.url, error);
    }
  }
  const author = page.author || toByline([article.author ?? '']);
  const image = [article.image, page.image].find((url) => url && isImageAllowed(url));
  // "BBC News" at the BBC says nothing new.
  return { ...article, image, author: author.startsWith(article.source) ? undefined : author || undefined };
}

/** Takes the newest article of every sector, then the second newest, and so on. */
export function rotateSectors(articles: Article[]) {
  const turns = new Map<string, number>();
  return articles
    .map((article) => {
      const turn = turns.get(article.sector) ?? 0;
      turns.set(article.sector, turn + 1);
      return { article, turn };
    })
    .sort((a, b) => a.turn - b.turn)
    .map(({ article }) => article);
}

/** The stories for the homepage. Every one has a picture, and those with an author come first. */
export async function getStories(articles: Article[], count: number) {
  const detailed = await Promise.all(rotateSectors(articles).slice(0, count + SPARE).map(addDetails));
  const stories = detailed.filter((article): article is Story => Boolean(article.image));
  return [...stories.filter((s) => s.author), ...stories.filter((s) => !s.author)].slice(0, count);
}
