import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/oswald';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'greko', template: '%s on greko' },
  description: 'News by market sector, in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to stories</a>
        {children}
      </body>
    </html>
  );
}
