'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SECTORS } from '@/lib/sectors';
import { Mark, Wordmark } from './marks';

const PAGES = [{ href: '/', name: 'Home', mark: 'home' }, { href: '/news', name: 'All news', mark: 'news' }];
const SECTOR_PAGES = SECTORS.map(({ slug, name }) => ({ href: `/news/${slug}`, name, mark: slug }));

export function Sidebar() {
  const pathname = usePathname();
  const links = (pages: typeof PAGES) => (
    <ul>
      {pages.map(({ href, name, mark }) => (
        <li key={href}>
          <Link href={href} aria-current={pathname === href ? 'page' : undefined}><Mark name={mark} />{name}</Link>
        </li>
      ))}
    </ul>
  );
  return (
    <header className="sidebar">
      <Link className="logo" href="/" aria-label="greko home"><Wordmark /></Link>
      <nav aria-label="Main">
        {links(PAGES)}
        {links(SECTOR_PAGES)}
      </nav>
    </header>
  );
}
