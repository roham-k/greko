import { MONOGRAM, SECTOR_MARKS, WORDMARK } from '@/lib/marks';

export function Wordmark() {
  return (
    <svg className="wordmark" viewBox={WORDMARK.viewBox} role="img" aria-label="greko">
      <path fill="currentColor" d={WORDMARK.d} />
    </svg>
  );
}

export function SectorMark({ slug }: { slug: string }) {
  return (
    <svg className="sector-mark" viewBox="0 0 175 175" aria-hidden="true">
      <path fill="currentColor" d={SECTOR_MARKS[slug]} />
    </svg>
  );
}

/** The brand panel: a mark between separated planes and fine lines. */
export function BrandPanel({ slug }: { slug?: string }) {
  return (
    <div className="panel" aria-hidden="true">
      <svg viewBox="0 0 389 234">
        <g fill="#fff" fillOpacity="0.12">
          <path d="M56 64h63v107H56zM275 79h63v107h-63z" />
        </g>
        <path d="M28.5 38v156.5H119M269 37.5h91.5V194" fill="none" stroke="#fff" strokeOpacity="0.4" />
        {slug ? (
          <path transform="translate(137 59.5) scale(0.657)" fill="#F7F6F2" d={SECTOR_MARKS[slug]} />
        ) : (
          <path transform="translate(147 31) scale(0.6857)" fill="#F7F6F2" d={MONOGRAM.d} />
        )}
      </svg>
    </div>
  );
}
