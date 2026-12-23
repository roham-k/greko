import { letter, ROWS } from '@/lib/lettering';

/** Greets the reader by name, in the letters of the logo when they can spell it. */
export function Greeting({ name }: { name: string }) {
  const word = letter(name);
  return (
    <h1 className="greeting">
      Welcome back,{' '}
      {word ? (
        <svg
          viewBox={`0 0 ${word.width} ${word.height}`} role="img" aria-label={name}
          style={{ '--rows': ROWS.above + ROWS.body + ROWS.below, '--below': ROWS.below } as React.CSSProperties}
        >
          <path d={word.d} />
        </svg>
      ) : <span>{name}</span>}
    </h1>
  );
}
