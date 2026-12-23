'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SECTORS } from '@/lib/sectors';
import { SectorMark } from './marks';

export function SectorNav() {
  const pathname = usePathname();
  const current = (href: string) => (pathname === href ? 'page' : undefined);
  return (
    <nav className="sectors" aria-label="Sectors">
      <Link href="/news" aria-current={current('/news')}>All news</Link>
      {SECTORS.map(({ slug, name }) => (
        <Link key={slug} href={`/news/${slug}`} aria-current={current(`/news/${slug}`)}>
          <SectorMark slug={slug} />
          {name}
        </Link>
      ))}
    </nav>
  );
}
