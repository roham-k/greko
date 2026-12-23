import Link from 'next/link';
import { Wordmark } from '@/components/marks';

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="news">
      <div className="site-head">
        <Link href="/" aria-label="greko home"><Wordmark /></Link>
      </div>
      {children}
    </div>
  );
}
