# Homepage design

A dark news dashboard that looks printed. The logo comes from a 1968 museum poster, so the page borrows from print of that time: dot screens, a few flat inks that do not line up perfectly, paper, and tall narrow headlines.

## Order

1. Header with the logo, links to every sector, and the date.
2. The four main stories, one in each corner. From 1180px wide they fill the first window.
3. Live panels: latest headlines, stories per sector, and clocks.
4. Six stories in a zigzag, two across.
5. The calendar.
6. Ten more stories in the same zigzag.

## What is real and what is a sample

| | Source |
| --- | --- |
| Latest headlines, stories per sector | Live, from the feeds in `lib/feeds.ts`. The page refreshes every 10 minutes |
| Clocks, dates, market holidays | Real |
| **The 20 stories, with their authors and dates** | **Samples, in `lib/stories.ts`** |
| **Company and industry events** | **Samples, in `lib/calendar.ts`** |

Replace the samples before launch. They name real companies.

## Color

| | Value | Used for |
| --- | --- | --- |
| Black | `#000000` | Page |
| Navy | `#081423` | Text on paper, dark prints |
| Deep blue | `#1B3854` | Prints, sector panel, company events |
| Blue | `#3A6A92` | Second ink in the prints |
| Light blue | `#86AFC9` | Thread, holidays, hover, focus |
| Slate teal | `#517B78` | Prints, clock panel, industry events |
| Mist blue | `#B7CBD2` | Small text, chart dots |
| Paper | `#ECEBE6` | Calendar, clock faces, selected link |

## Parts

- **Prints.** One wide picture per story in `public/prints`, with the company logo on a flat disc. `disc.x` in `lib/stories.ts` says where the disc sits.
- **Zigzag.** The right column hangs lower than the left. A thread joins each story to the next and draws itself while you scroll. On phones the cards alternate sides instead.
- **Stories per sector.** One dot is one story, busiest sector first. If a sector passes 24 stories, a dot stands for more than one and the note below says so.
- **Calendar.** The only large paper surface, so it stands out. It shows five weeks starting with the current one, in New York time. Dotted blue is a holiday, deep blue is a company event, teal is an industry event.
- **Background.** The moving pattern from before, much darker. Its two strengths are in `makeField` in `lib/field.ts`. With reduced motion turned on, it and the thread hold still.

## Type and shape

Oswald for headlines, Inter for reading, IBM Plex Mono for authors and dates. Corners are 28px, or 20px below 720px, and continuous where the browser supports them.

## Logos

The files in `public/logos` come from [Simple Icons](https://simpleicons.org) (CC0), [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT) and Wikimedia Commons (JP Morgan, marked public domain). They are still trademarks of their owners, so check each company's brand rules before launch.

## Open questions

1. Where should a story card lead? Setting `href` on a story in `lib/stories.ts` turns its card into a link.
2. Where should real calendar events come from?
3. The news pages are still light. Should they move to this look?
