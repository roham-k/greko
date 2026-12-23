import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { News } from '@/lib/feeds';
import { getHeadlines, getPulse, MAX_DOTS } from '@/lib/pulse';
import { getSector, SECTORS } from '@/lib/sectors';
import { Clocks } from './clocks';
import styles from './panels.module.css';

const time = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York',
});

const stories = (n: number) => `${n} ${n === 1 ? 'story' : 'stories'}`;

/** Live panels. Everything here comes from the news feeds, except the clocks. */
export function Panels({ news, now }: { news: News; now: Date }) {
  const headlines = getHeadlines(news.articles, 6);
  const { rows, perDot, total } = getPulse(news.articles, SECTORS, now);
  return (
    <section className={styles.panels} aria-label="Dashboard">
      <div className={`${styles.panel} ${styles.headlines}`}>
        <h2>Latest headlines</h2>
        {headlines.length === 0 && <p>No headlines right now. Try again in a few minutes.</p>}
        <ol>
          {headlines.map((article) => (
            <li key={article.url}>
              <a href={article.url} target="_blank" rel="noreferrer">
                <h3>{article.title}</h3>
                <p>
                  <span>{article.source}</span>
                  <span>{getSector(article.sector)?.name}</span>
                  <time dateTime={article.publishedAt}>{time.format(new Date(article.publishedAt))}</time>
                </p>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${styles.panel} ${styles.pulse}`}>
        <h2>{stories(total)} in 24 hours</h2>
        <ul>
          {rows.map(({ slug, name, count, dots }) => (
            <li key={slug}>
              <Link href={`/news/${slug}`} aria-label={`${name}, ${stories(count)}`}>
                <span>{name}</span>
                <span className={styles.track}>
                  <span className={styles.dots} style={{ '--dots': dots, '--max': MAX_DOTS } as CSSProperties} />
                </span>
                <b>{count}</b>
              </Link>
            </li>
          ))}
        </ul>
        <p>{perDot === 1 ? 'One dot is one story.' : `One dot is up to ${perDot} stories.`}</p>
      </div>

      <div className={`${styles.panel} ${styles.time}`}><Clocks /></div>
    </section>
  );
}
