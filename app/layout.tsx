import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import { Background } from '@/components/background';
import { Sidebar } from '@/components/sidebar';
import { fontFace } from '@/lib/font';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'greko', template: '%s on greko' },
  description: 'News by market sector, in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><style>{fontFace()}</style></head>
      <body>
        <a className="skip" href="#main">Skip to stories</a>
        <Sidebar />
        <div className="sheet">
          <Background />
          {children}
        </div>
      </body>
    </html>
  );
}
