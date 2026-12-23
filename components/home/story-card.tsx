import Image from 'next/image';
import { printStyle, type Story } from '@/lib/stories';
import styles from './home.module.css';

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

type Props = { story: Story; sizes: string; eager?: boolean; thread?: boolean };

export function StoryCard({ story, sizes, eager, thread }: Props) {
  const className = [styles.card, story.light && styles.light].filter(Boolean).join(' ');
  const card = (
    <article className={className} style={printStyle(story)}>
      <div className={styles.print}>
        <Image src={`/prints/${story.slug}.webp`} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} />
        <img
          className={story.disc.dark ? styles.onDark : styles.onLight}
          src={`/logos/${story.slug}.svg`} alt={story.company} width={100} height={100}
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      <div className={styles.caption}>
        <h2>{story.title}</h2>
        <p className={styles.meta}>
          <span>{story.author}</span>
          <time dateTime={story.date}>{day.format(new Date(story.date))}</time>
          <span>{story.minutes} min read</span>
          <span>{story.sector}</span>
        </p>
      </div>
    </article>
  );
  return (
    <li>
      {story.href ? <a href={story.href}>{card}</a> : card}
      {thread && (
        <svg className={styles.thread} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C90 0 10 100 100 100" />
        </svg>
      )}
    </li>
  );
}
