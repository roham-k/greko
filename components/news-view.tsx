import type { Article, News } from '@/lib/feeds';
import { getSector } from '@/lib/sectors';
import { BrandPanel } from './marks';
import { SectorNav } from './sector-nav';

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

export function NewsView({ title, description, news, limit, sector }: Props) {
  const [lead, ...rest] = news.articles.slice(0, limit);
  return (
    <>
      <SectorNav />
      <main id="main">
        <header className="page-head">
          <h1>{title}</h1>
          <p>{description}</p>
        </header>

        {news.unavailable.length > 0 && (
          <p className="notice" role="status">Not available right now: {news.unavailable.join(', ')}.</p>
        )}

        {lead ? (
          <article className="lead">
            <div>
              <Meta article={lead} showSector={!sector} />
              <h2>{lead.title}</h2>
              {lead.summary && <p className="summary">{lead.summary}</p>}
              <a className="button" href={lead.url} target="_blank" rel="noreferrer">
                Read at {lead.source} <span aria-hidden="true">→</span>
              </a>
            </div>
            <BrandPanel slug={sector} />
          </article>
        ) : (
          <p className="empty">No stories to show. Try again in a few minutes.</p>
        )}

        {rest.length > 0 && (
          <section aria-label="Latest stories">
            <ul className="stories">
              {rest.map((article) => (
                <li key={article.url}>
                  <Meta article={article} showSector={!sector} />
                  <h3><a href={article.url} target="_blank" rel="noreferrer">{article.title}</a></h3>
                  {article.summary && <p className="summary">{article.summary}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
