import { Wordmark } from '@/components/marks';
import { StoryCard } from '@/components/home/story-card';
import { Texture } from '@/components/home/texture';
import styles from '@/components/home/home.module.css';
import { MORE, REST, TOP } from '@/lib/stories';

export default function Page() {
  return (
    <main id="main" className={styles.home}>
      <section className={styles.hero} aria-label="Top stories">
        <Texture name="ink" className={styles.texture} />
        <h1 className={styles.logo}><Wordmark /></h1>
        <ul className={styles.top}>
          {TOP.map((story) => (
            <StoryCard key={story.title} story={story} sizes="(max-width: 1099px) 46vw, 24vw" eager />
          ))}
        </ul>
      </section>

      <section className={styles.more} aria-label="More stories">
        <Texture name="field" className={styles.texture} />
        <ul className={styles.grid}>
          {MORE.map((story) => (
            <StoryCard key={story.title} story={story} sizes="(max-width: 719px) 30vw, (max-width: 1099px) 23vw, 15vw" />
          ))}
        </ul>
      </section>

      <section className={styles.rest} aria-label="All other stories">
        <Texture name="current" className={styles.texture} />
        <ul className={`${styles.grid} ${styles.dense}`}>
          {REST.map((story) => (
            <StoryCard key={story.title} story={story} sizes="(max-width: 719px) 30vw, (max-width: 1099px) 15vw, 11vw" />
          ))}
        </ul>
      </section>
    </main>
  );
}
