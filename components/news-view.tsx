import type { Article, News } from '@/lib/feeds';
import { getSector } from '@/lib/sectors';
import { addDetails, type Story } from '@/lib/stories';
import { StoryCard } from './story-card';

const time = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'UTC',
});

function Meta({ article, showSector }: { article: Article; showSector: boolean }) {
  return (
    <p className="meta">
      <span>{article.source}</span>
      {showSector && <span>{getSector(article.sector)?.name}</span>}
      <time dateTime={article.publishedAt}>{time.format(new Date(article.publishedAt))} UTC</time>
    </p>
  );
}

type Props = { title: string; description: string; news: News; limit: number; sector?: string };

/** The newest stories with a picture as cards, then the rest as a list. */
export async function NewsView({ title, description, news, limit, sector }: Props) {
  const articles = news.articles.slice(0, limit);
  const newest = await Promise.all(articles.slice(0, 4).map(addDetails));
  const cards = newest.filter((article): article is Story => Boolean(article.image)).slice(0, 2);
  const rest = articles.filter(({ url }) => !cards.some((card) => card.url === url));
  return (
    <main id="main" className="news">
      <header className="page-head">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      {news.unavailable.length > 0 && (
        <p className="notice" role="status">Not available right now: {news.unavailable.join(', ')}.</p>
      )}
      {articles.length === 0 && <p>No stories to show. Try again in a few minutes.</p>}

      {cards.length > 0 && (
        <ul className="cards">
          {cards.map((story) => (
            <li key={story.url}><StoryCard story={story} sizes="(max-width: 719px) 92vw, 40vw" eager /></li>
          ))}
        </ul>
      )}

      {rest.length > 0 && (
        <section aria-label="Latest stories">
          <ul className="stories">
            {rest.map((article) => (
              <li key={article.url}>
                <h3><a href={article.url} target="_blank" rel="noreferrer">{article.title}</a></h3>
                {article.summary && <p className="summary">{article.summary}</p>}
                <Meta article={article} showSector={!sector} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
