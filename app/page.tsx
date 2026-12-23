import { Calendar } from '@/components/calendar';
import { Greeting } from '@/components/greeting';
import { StoryCard } from '@/components/story-card';
import { getCalendar } from '@/lib/calendar';
import { getNews } from '@/lib/feeds';
import { SECTORS } from '@/lib/sectors';
import { getStories, type Story } from '@/lib/stories';
import { getUser } from '@/lib/user';
import styles from './page.module.css';

export const revalidate = 600;

const SIZES = '(max-width: 719px) 92vw, (max-width: 959px) 46vw, 40vw';

const Stories = ({ stories, className, eager }: { stories: Story[]; className: string; eager?: boolean }) => (
  <ul className={className}>
    {stories.map((story) => <li key={story.url}><StoryCard story={story} sizes={SIZES} eager={eager} /></li>)}
  </ul>
);

export default async function Page() {
  const [user, news] = await Promise.all([getUser(), getNews(SECTORS)]);
  const stories = await getStories(news.articles, 16);
  return (
    <main id="main" className={styles.home}>
      <Greeting name={user.name} />
      {stories.length === 0 && <p>No stories right now. Try again in a few minutes.</p>}
      <Stories className={styles.square} stories={stories.slice(0, 4)} eager />
      <Stories className={styles.zigzag} stories={stories.slice(4, 10)} />
      <Calendar {...getCalendar(new Date())} />
      <Stories className={styles.zigzag} stories={stories.slice(10)} />
    </main>
  );
}
