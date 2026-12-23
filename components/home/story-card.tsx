import type { Story } from '@/lib/stories';
import styles from './home.module.css';

export function StoryCard({ story, eager }: { story: Story; eager?: boolean }) {
  const card = (
    <>
      <span className={styles.thumb}>
        <img src={story.logo} alt="" width={100} height={100} loading={eager ? 'eager' : 'lazy'} />
      </span>
      <h2 className={styles.title}>{story.title}</h2>
    </>
  );
  return <li>{story.href ? <a className={styles.link} href={story.href}>{card}</a> : card}</li>;
}
