import Image from 'next/image';
import { loadsDirectly } from '@/lib/hosts';
import type { Story } from '@/lib/stories';
import styles from './story-card.module.css';

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });

type Props = { story: Story; sizes: string; eager?: boolean };

/** Opens the article at its publisher. */
export function StoryCard({ story, sizes, eager }: Props) {
  return (
    <article className={styles.card}>
      <a href={story.url} target="_blank" rel="noreferrer">
        <div className={styles.photo}>
          <Image
            src={story.image} alt="" fill sizes={sizes}
            loading={eager ? 'eager' : 'lazy'} unoptimized={loadsDirectly(story.image)}
          />
        </div>
        <h2>{story.title}</h2>
        <p>
          {story.author && <span>{story.author}</span>}
          <span>{story.source}</span>
          <time dateTime={story.publishedAt}>{day.format(new Date(story.publishedAt))}</time>
        </p>
      </a>
    </article>
  );
}
