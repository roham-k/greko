import { existsSync } from 'node:fs';
import { join } from 'node:path';

const FILE = 'PPNeueMachina-InktrapRegular';
const FORMATS = { woff2: 'woff2', woff: 'woff', otf: 'opentype' };

/**
 * PP Neue Machina is a paid font, so its file is not in this public repo.
 * It is used when it is in public/fonts or installed on the reader's computer. Until then the page uses Bricolage Grotesque.
 */
export function fontFace() {
  const files = Object.entries(FORMATS)
    .filter(([ending]) => existsSync(join(process.cwd(), 'public/fonts', `${FILE}.${ending}`)))
    .map(([ending, format]) => `url(/fonts/${FILE}.${ending}) format("${format}")`);
  const src = ['local("PP Neue Machina Inktrap Regular")', `local("${FILE}")`, ...files].join(',');
  return `@font-face{font-family:"PP Neue Machina Inktrap";font-display:swap;src:${src}}`;
}
