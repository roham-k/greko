import { Wordmark } from '@/components/marks';
import { Background } from '@/components/home/background';
import { Calendar } from '@/components/home/calendar';
import { StoryCard } from '@/components/home/story-card';
import styles from '@/components/home/home.module.css';
import { AFTER, BEFORE, MAIN } from '@/lib/stories';

export const revalidate = 3600; // Moves the calendar on to the next day.

export default function Page() {
  return (
    <main id="main" className={styles.home} data-dark>
      <Background />
      <h1 className={styles.logo}><Wordmark /></h1>
      <ul className={styles.square}>
        {MAIN.map((story) => <StoryCard key={story.title} story={story} eager />)}
      </ul>
      <ul className={styles.rows}>
        {BEFORE.map((story) => <StoryCard key={story.title} story={story} />)}
      </ul>
      <Calendar />
      <ul className={styles.rows}>
        {AFTER.map((story) => <StoryCard key={story.title} story={story} />)}
      </ul>
    </main>
  );
}
