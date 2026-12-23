import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main">
      <div className="page-head">
        <h1>Page not found</h1>
        <p><Link href="/">Go to the homepage</Link></p>
      </div>
    </main>
  );
}
