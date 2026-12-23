import Image from 'next/image';
import type { Story } from '@/lib/stories';
import styles from './home.module.css';

type Props = { story: Story; sizes: string; eager?: boolean };

export function StoryCard({ story, sizes, eager }: Props) {
  const card = (
    <>
      <span className={styles.thumb}>
        <Image src={story.image} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} />
      </span>
      <h2 className={styles.title}>{story.title}</h2>
    </>
  );
  return <li>{story.href ? <a className={styles.link} href={story.href}>{card}</a> : card}</li>;
}
