import { Background } from '@/components/home/background';
import { Calendar } from '@/components/home/calendar';
import { Header } from '@/components/home/header';
import { Panels } from '@/components/home/panels';
import { StoryCard } from '@/components/home/story-card';
import styles from '@/components/home/home.module.css';
import { getCalendar } from '@/lib/calendar';
import { getNews } from '@/lib/feeds';
import { SECTORS } from '@/lib/sectors';
import { AFTER, BEFORE, MAIN, type Story } from '@/lib/stories';

export const revalidate = 600; // Refreshes the live panels and the calendar.

const Zigzag = ({ stories }: { stories: Story[] }) => (
  <ul className={styles.zigzag}>
    {stories.map((story) => <StoryCard key={story.slug} story={story} sizes="(max-width: 719px) 92vw, 46vw" thread />)}
  </ul>
);

export default async function Page() {
  const now = new Date();
  const calendar = getCalendar(now);
  return (
    <div className={styles.home} data-dark>
      <Background />
      <Header date={calendar.heading} />
      <main id="main">
        <ul className={styles.square}>
          {MAIN.map((story) => <StoryCard key={story.slug} story={story} sizes="(max-width: 899px) 92vw, 48vw" eager />)}
        </ul>
        <Panels news={await getNews(SECTORS)} now={now} />
        <Zigzag stories={BEFORE} />
        <Calendar {...calendar} />
        <Zigzag stories={AFTER} />
      </main>
    </div>
  );
}
