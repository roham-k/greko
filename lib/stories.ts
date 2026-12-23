import type { CSSProperties } from 'react';

type Palette = 'navy' | 'deep' | 'blue' | 'sky' | 'mist' | 'teal' | 'bone';

export type Story = {
  title: string;
  author: string;
  date: string;
  minutes: number;
  sector: string;
  company: string;
  slug: string;
  /** Paper color of the print, and whether it is light enough to need dark text. */
  paper: Palette;
  light: boolean;
  /** The flat disc in the print that carries the logo: how far across it sits, and if it is dark. */
  disc: { x: number; dark: boolean };
  href?: string;
};

const LIGHT: Palette[] = ['sky', 'mist', 'bone'];

function story(
  company: string, title: string, author: string, date: string, minutes: number, sector: string,
  paper: Palette, x: number, disc: 'dark' | 'light',
): Story {
  return {
    company, title, author, date, minutes, sector, paper,
    slug: company.toLowerCase().replaceAll(' ', '-'),
    light: LIGHT.includes(paper),
    disc: { x, dark: disc === 'dark' },
  };
}

// Every story here is a sample. The headlines, authors and dates are made up.
export const MAIN = [
  story('Claude', 'A working day with Claude at the next desk', 'Maya Torres', '2026-12-22', 8, 'Technology', 'deep', 76, 'light'),
  story('OpenAI', 'How OpenAI decides when a model is ready', 'Daniel Okafor', '2026-12-22', 11, 'Technology', 'teal', 76, 'dark'),
  story('Gemini', 'Gemini moves into the tools people already use', 'Lena Fischer', '2026-12-21', 6, 'Technology', 'navy', 76, 'light'),
  story('JP Morgan', 'JP Morgan and the return of the branch bank', 'Samuel Reyes', '2026-12-21', 9, 'Markets', 'mist', 76, 'dark'),
];

export const BEFORE = [
  story('Nvidia', 'The chip floor that never turns its lights off', 'Priya Raman', '2026-12-21', 12, 'Technology', 'teal', 70, 'light'),
  story('Apple', 'Apple and the patience of a ten year product', 'Jonah Weiss', '2026-12-20', 7, 'Technology', 'bone', 30, 'dark'),
  story('Microsoft', 'Microsoft rebuilds the office around the meeting', 'Aiko Tanabe', '2026-12-20', 5, 'Technology', 'deep', 50, 'light'),
  story('Amazon', 'One parcel, nine hands, two days', 'Carla Mendes', '2026-12-19', 14, 'Economy', 'mist', 50, 'dark'),
  story('Tesla', 'The quiet economics of a charging stop', 'Owen Hart', '2026-12-19', 6, 'Energy', 'navy', 72, 'dark'),
  story('Goldman Sachs', 'How Goldman Sachs reads a quiet market', 'Nadia Rahman', '2026-12-18', 8, 'Markets', 'bone', 50, 'dark'),
];

export const AFTER = [
  story('Visa', 'The two seconds between a tap and a sale', 'Felix Moreau', '2026-12-18', 9, 'Markets', 'blue', 28, 'dark'),
  story('Stripe', 'Stripe and the shops with no front door', 'Grace Lindqvist', '2026-12-17', 7, 'Technology', 'mist', 68, 'light'),
  story('Spotify', 'The long afterlife of a hit song', 'Mateo Silva', '2026-12-17', 5, 'Technology', 'teal', 50, 'dark'),
  story('Toyota', 'Toyota keeps its faith in the hybrid', 'Hana Sato', '2026-12-16', 10, 'Energy', 'deep', 56, 'light'),
  story('Airbus', 'An airliner comes together in Toulouse', 'Claire Dubois', '2026-12-16', 13, 'Economy', 'sky', 30, 'dark'),
  story('Sony', 'Sony and the second life of the game disc', 'Ravi Menon', '2026-12-15', 6, 'Technology', 'navy', 50, 'light'),
  story('Netflix', 'How Netflix chooses what you see first', 'Ella Novak', '2026-12-15', 8, 'Technology', 'teal', 66, 'light'),
  story('Airbnb', 'The town that learned to live with Airbnb', 'Tomas Berg', '2026-12-14', 11, 'Real estate', 'bone', 50, 'dark'),
  story('Volvo', 'Volvo and the long story of the seat belt', 'Ingrid Falk', '2026-12-14', 7, 'Economy', 'mist', 30, 'dark'),
  story('Nokia', 'Nokia after the phone', 'Peter Laine', '2026-12-13', 9, 'Technology', 'blue', 70, 'light'),
];

export const printStyle = ({ paper, disc }: Story) =>
  ({ '--paper': `var(--${paper})`, '--x': `${disc.x}%` }) as CSSProperties;
