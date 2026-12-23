# Homepage design

## Rationale

The texture references share one idea: a strict grid that something living moves through. The page is built on that idea, and gets denser as you scroll, the way the ink reference does from top to bottom.

| Reference | What it does | What the page takes from it |
| --- | --- | --- |
| Crouwel poster (6) | A double-ruled grid, half black and half bone | The base layer of every section, and the hard switch from black to white |
| Ink lines (7) | Ruled lines wander until they turn to smoke | The hero. Each line is redrawn 260 times while its points drift |
| Two-value field (4) | Organic shapes made only from square cells with two states | The second section. Each cell holds one of two arcs, and neighbouring arcs join into paths |
| Hairline forms (5) | Growth and motion drawn with one line weight | The third section, and most thumbnails |
| Coral mesh and stick figure (7) | A folded net, and a body made from a few strokes | Thumbnails |

Human connection is carried by the forms and not by words: two sets of rings growing into one, threads that meet at a waist, arcs that only make a path together.

The arcs replace the arrows in reference 4, so the texture is greko's own.

## Layout

Sizes are for a 1440 by 900 window.

| | Hero | Second section | Third section |
| --- | --- | --- | --- |
| Stories | 4 | 12 | 24 |
| Columns, 1100px and wider | 4 | 6 | 8 |
| Columns, 720 to 1099px | 4, or 2 in portrait | 4 | 6 |
| Columns, below 720px | 2 | 3 | 3 |
| Thumbnail | 310 by 387 (4:5) | 197 by 197 (1:1) | 141 by 141 (1:1) |
| Title | 22px, medium | 16px, medium | 14px, medium |
| Row gap | 20px when stacked | 56px | 48px |

- **Hero height:** 88% of the window. The last 12% shows the next section and the tops of its cards.
- **Side margin:** 4% of the width, from 20px to 64px. Content stops growing at 1680px.
- **Column gap:** 28px, or 16px below 720px.
- **Spacing scale:** 12, 16, 20, 24, 28, 32, 48, 56, 96, 128.
- **Radius:** 28px on every card and section, or 22px below 720px. Browsers that support continuous corners use them on cards, at 1.6 times the radius so they look the same size.
- **Grid square:** 28px, the same as the radius and the column gap.

## Color

| Color | Where it appears |
| --- | --- |
| Black `#000000` | Hero background, start of the third section, text on white, app icon |
| White `#FFFFFF` | Logo, text on black, top of the second section, arcs |
| Soft white `#F7F6F2` | End of the second section, light thumbnails |
| Navy `#081423` | Middle of the third section's gradient, dark thumbnails |
| Deep blue `#1B3854` | End of the third section's gradient, thumbnail gradients |
| Mist blue `#B7CBD2` | Cells in the second section, thumbnail gradients |
| Slate `rgb(136 162 188)` | Hero ink. Overlaps add up to white |
| Mid blue `rgb(80 122 158)` | Lines in the third section, darker end of the cell gradient |

Slate and mid blue are not in the palette image. They sit between deep blue and mist blue, like the middle of its gradient bar. Slate teal is in the palette but not used, because the brief asks for black, white and blue.

## Texture

| Section | Layers, back to front | Density | Motion |
| --- | --- | --- | --- |
| Hero | Black, double grid at 7% white, ink lines | One line per 28px, calm at the left and turbulent at the right | Draws itself in about 4 seconds, then stops |
| Second | White to soft white, double grid at 5% navy, cells | Organic patches of 28px cells | Cells flip one at a time, slowly, while on screen |
| Third | Black to navy to deep blue, double grid at 4% white, currents | One path per 1,100 square pixels | Draws itself in about 4 seconds, then stops |
| Cards | Generated artwork on a gradient with fine grain | Finer than the section behind it | None |

- Ink stops short of the logo and hero titles, so text stays clear.
- Textures pause when they are off screen. With reduced motion turned on, each one appears finished and still.
- Without JavaScript, the grid, colors and cards still show.

## Open questions

1. **Navigation:** the brief lists no menu, so the homepage has none. The news pages still work at `/news` and `/news/<sector>`, but nothing on the homepage links to them. Where should that link go?
2. **Live stories:** should the two lower sections show the live news feeds? The feeds carry no images, so each story would need generated artwork or a new image source.
3. **Card links:** placeholder cards do not link anywhere. Should a card open the publisher's page or a greko page?
4. **Slate teal:** it is in the palette image but not in the brief. Leave it out for good?
5. **Single icon logo:** it is used as the app icon only. Should it also appear on the page?
6. **Brand names:** are company names the final kind of title, or stand-ins for headlines? Headlines need two or three lines, which changes the row spacing.
