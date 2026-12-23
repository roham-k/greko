# Design

A dark news page built from the greko logo. The logo sits on a grid of squares with small round corners, and everything else borrows from it.

## Page

1. Sidebar with the logo and a link to every page. It stays in place on all pages. Below 960px it becomes a row at the top.
2. Greeting with the reader's name.
3. The four main stories, one in each corner.
4. Six stories in a zigzag, two across.
5. The calendar.
6. Six more stories in the same zigzag.

The news pages use the same sidebar, background and cards.

## Parts

- **Background.** The moving pixel pattern, at its original brightness. Squares that are not lit still show a faint line, so no part of the page is plain black. The strengths are at the top of `lib/field.ts`. With reduced motion turned on it holds still.
- **Name.** Drawn in the letters of the logo by `lib/lettering.ts`, which has a to z. A name with other characters uses the normal font instead. The name itself comes from `lib/user.ts`. Read it from the session once there are accounts.
- **Photos.** One corner steps away on the grid of the background. In the main four, those corners face the middle.
- **Calendar.** Paper, so it stands out from the dark. It shows five weeks starting with the current one, in New York time.

## Stories

Every story is real and opens at its publisher. `lib/stories.ts` takes the newest article of each sector in turn from the feeds, then reads the picture and author from the article page when the feed has none. The page refreshes every 10 minutes.

Pictures only load from the hosts in `lib/hosts.ts`. When you add a feed, add its hosts there too.

**Before launch:** the photos and headlines belong to their publishers. Check each publisher's terms for showing them.

## Calendar dates

All dates are real and run to June 2027. Add later ones to `lib/calendar.ts`. A day can hold one event.

| | Source |
| --- | --- |
| Markets closed | [New York Stock Exchange](https://www.nyse.com/trade/hours-calendars) |
| Fed meeting | [Federal Reserve](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) |
| Jobs report | [Bureau of Labor Statistics](https://www.bls.gov/schedule/news_release/empsit.htm) |
| Inflation report | [Bureau of Labor Statistics](https://www.bls.gov/schedule/news_release/cpi.htm) |
| JPMorgan earnings | [Company announcement](https://www.businesswire.com/news/home/20261218567541/en/JPMorganChase-to-Host-Fourth-Quarter-and-Full-Year-2026-Earnings-Call) |

## Font

The design uses one font in one weight: **PP Neue Machina Inktrap Regular**, by [Pangram Pangram](https://pangrampangram.com/products/neue-machina). It is a paid font, so its file is not in this public repo and git ignores it. Until the file is there, the page shows Bricolage Grotesque, a free font that also has ink traps.

To turn it on, put `PPNeueMachina-InktrapRegular` in `public/fonts` as `.woff2`, `.woff` or `.otf`, then build again. No code change is needed. It also shows on any computer that has the font installed.

The free trial covers testing. A public site needs a web license, and the server that builds the site needs the file.

## Color

| | Value | Used for |
| --- | --- | --- |
| Black | `#000000` | Page |
| Navy | `#081423` | Sidebar, text on paper |
| Deep blue | `#1B3854` | Current page in the sidebar, company events |
| Light blue | `#86AFC9` | Name, hover, focus, holidays |
| Slate teal | `#517B78` | Second month. Economy events use a darker step, `#44706D` |
| Mist blue | `#B7CBD2` | Small text, sidebar links |
| Paper | `#ECEBE6` | Calendar |
