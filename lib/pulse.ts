import type { Article } from './feeds';
import type { Sector } from './sectors';

const DAY = 86_400_000;
export const MAX_DOTS = 24;

/** How many stories each sector published in the last 24 hours, busiest first. */
export function getPulse(articles: Article[], sectors: Sector[], now: Date) {
  const recent = articles.filter((a) => {
    const age = now.getTime() - Date.parse(a.publishedAt);
    return age >= 0 && age < DAY;
  });
  const rows = sectors
    .map(({ slug, name }) => ({ slug, name, count: recent.filter((a) => a.sector === slug).length }))
    .sort((a, b) => b.count - a.count);
  // One dot stands for one story until the longest row would not fit.
  const perDot = Math.max(1, Math.ceil((rows[0]?.count ?? 0) / MAX_DOTS));
  return { rows: rows.map((row) => ({ ...row, dots: Math.ceil(row.count / perDot) })), perDot, total: recent.length };
}

/** The newest story from each source in turn, so one busy feed cannot fill the list. */
export function getHeadlines(articles: Article[], limit: number) {
  const seen = new Set<string>();
  const first = articles.filter((a) => !seen.has(a.source) && seen.add(a.source));
  return [...first, ...articles.filter((a) => !first.includes(a))].slice(0, limit);
}
