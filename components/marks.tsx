import { PAGE_MARKS, SECTOR_MARKS, WORDMARK } from '@/lib/marks';

export function Wordmark() {
  return (
    <svg className="wordmark" viewBox={WORDMARK.viewBox} role="img" aria-label="greko">
      <path fill="currentColor" d={WORDMARK.d} />
    </svg>
  );
}

/** The small mark beside a link: a sector, "home" or "news". */
export function Mark({ name }: { name: string }) {
  return (
    <svg className="mark" viewBox="0 0 175 175" aria-hidden="true">
      <path fill="currentColor" d={SECTOR_MARKS[name] ?? PAGE_MARKS[name]} />
    </svg>
  );
}
