import Link from 'next/link';
import { Wordmark } from '@/components/marks';
import { SECTORS } from '@/lib/sectors';
import styles from './home.module.css';

export function Header({ date }: { date: string }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}><Wordmark /></h1>
      <nav className={styles.nav} aria-label="Sectors">
        <Link href="/news">All news</Link>
        {SECTORS.map(({ slug, name }) => <Link key={slug} href={`/news/${slug}`}>{name}</Link>)}
      </nav>
      <p className={styles.date}>{date}</p>
    </header>
  );
}
