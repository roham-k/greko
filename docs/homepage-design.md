# Homepage design

One black page with one moving background, from top to bottom. Nothing divides it into sections.

## Order

1. Logo.
2. The four main stories, one in each corner of a square.
3. Three rows of four stories.
4. A gap with the calendar.
5. Six rows of four stories.

## Layout

| | Size |
| --- | --- |
| Main square | 920px wide. Grows with the window height, so tall screens show all of it |
| Rows | 4 across, or 2 across below 720px |
| Gaps | 28px between columns, 56px between rows, 128px around the calendar. Smaller on phones |
| Corners | 28px, or 22px below 720px. Continuous corners where the browser supports them |
| Content width | Up to 1680px, with side margins from 20px to 64px |

From 1400px the logo sits beside the square. On smaller windows it sits above.

## Color

Black and white only. Grays are white at low strength.

| | Value |
| --- | --- |
| Page | `#000000` |
| Background squares | White at 5.5%, with arcs at 12% |
| Dark tiles | `#1A1A1A` with a white logo |
| Light tiles | `#FFFFFF` with a black logo |

To make the background quieter or stronger, change the two values in `makeField` in `lib/field.ts`.

## Background

A 28px grid where every square is off, or on with one of two arcs. Neighbouring squares tend to agree, so the shapes look grown, and the arcs join into paths. It drifts slowly and stays in place while the page scrolls. With reduced motion turned on it holds still.

## Calendar

The background pattern, enlarged until each square holds a day. An event day switches to white, and events next to each other join into one shape. Today is the gray path.

- It shows five weeks, starting with the current one, and moves on by itself. Dates follow New York time.
- Events are in `lib/calendar.ts`. The market holidays are real. **The other events are placeholders.**

## Logos

The files in `public/logos` are single color versions, matched in visual size. They come from [Simple Icons](https://simpleicons.org) (CC0), [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT) and Wikimedia Commons (JP Morgan, Novartis, Pfizer, BlackRock and Roche, marked public domain). The logos are still trademarks of their owners, so check each company's brand rules before launch.

## Open questions

1. Nothing on the homepage links to `/news` or the sector pages yet. Where should that link go?
2. Cards do not link anywhere yet. Should a card open the publisher's page or a greko page?
3. Where should real calendar events come from?
