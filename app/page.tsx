import { connection } from 'next/server';
import { NewsView } from '@/components/news-view';
import { getNews } from '@/lib/feeds';
import { SECTORS } from '@/lib/sectors';

export default async function Page() {
  await connection(); // Render on request, so a build never depends on the feeds.
  return (
    <NewsView
      title="All news"
      description="The latest from every sector, newest first."
      news={await getNews(SECTORS)}
      limit={41}
    />
  );
}
