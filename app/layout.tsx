import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import { Wordmark } from '@/components/marks';

export const metadata: Metadata = {
  title: { default: 'greko', template: '%s · greko' },
  description: 'News by market sector, in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to stories</a>
        <div className="site-head">
          <Link href="/" aria-label="greko home"><Wordmark /></Link>
        </div>
        {children}
      </body>
    </html>
  );
}
