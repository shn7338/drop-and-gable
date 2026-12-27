# Drop & Gable · Wallpaper roll calculator

[Open the planner](https://dropandgable.pages.dev/) · [Try a sloped wall](https://dropandgable.pages.dev/#slope) · [Check a gable](https://dropandgable.pages.dev/#check) · [Read the method](https://dropandgable.pages.dev/method)

A roll can contain more square footage than the wall and still run short. Drop & Gable lays out vertical strips, checks the high point inside each strip and fits the blanks onto physical rolls. Use it when ordering patterned wallpaper for an attic, comparing roll lengths or preparing a printed cutting list for a paperhanger.

![The center strip must reach the 90-inch peak although both seams are 80 inches tall.](five-strips.svg)

## Measure on site

Download the [one-page fillable worksheet](https://dropandgable.pages.dev/wallpaper-measurement-sheet.pdf) or open the [measurement guide](https://dropandgable.pages.dev/how-to-measure). It covers eight wall profiles, one roll label and two shop offers. Print on US Letter or use Fit on A4. Use a PDF reader with form support to type and save locally. The QR code opens the planner without embedding any entries.

On a gable, record width W, left and right heights L and R, peak height P, and horizontal peak position X from the left. For W = 140 and X = 84, check for a 56-inch run on the right. For L = 60, R = 70 and P = 108, the halfway heights on straight slopes should be 84 and 89 inches. To use the offline skill, copy W, L, R, P and X to `width`, `left`, `right`, `peak` and `x` respectively. Keep completed sheets and shop quotes private.

## Verify the estimate by hand

Open the [five-strip example](https://dropandgable.pages.dev/#check). All lengths below are inches.

* The wall is 100 wide with two 40-high edges. Its peak is 90 high, 50 from the left.
* Each roll is 20 wide and 360 long. The match is free. Allow 4 extra per strip, split equally between top and bottom.
* Five full widths cover the wall. The middle blank must include the ridge.

| Strip | Span from left | Highest point | Blank | Roll | Start on roll |
| --- | --- | ---: | ---: | ---: | ---: |
| A1 | 0–20 | 60 | 64 | 1 | 0 |
| A2 | 20–40 | 80 | 84 | 1 | 64 |
| A3 | 40–60 | 90 | 94 | 1 | 148 |
| A4 | 60–80 | 80 | 84 | 1 | 242 |
| A5 | 80–100 | 60 | 64 | 2 | 0 |

The wall area is 6,500 square inches. One roll contains 7,200 square inches, yet the five blanks add up to **390 linear inches**. Two rolls are needed. The first has 34 inches left, the second 296. See the [diagram and off-center variation](https://dropandgable.pages.dev/gable-wall-wallpaper).

## Compare other jobs

| Use case | Enter or open | Expected outcome |
| --- | --- | --- |
| [Ceiling rising left to right](https://dropandgable.pages.dev/#slope) | 140 wide, heights 60 and 108, balanced edges, 21 × 396 roll, 4 total trim, 20.5 half-drop repeat, one repeat reserved per roll | 7 strips totaling 640 in, 2 physical rolls |
| [Flat wall with a half-drop print](https://dropandgable.pages.dev/#flat) | 120 × 96 wall, same roll, repeat, reserve and trim | 6 strips, 2 rolls. Odd strips come from roll 1, even strips from roll 2 |
| [Single vs double roll calculator](https://dropandgable.pages.dev/single-double-roll) | 120 × 96 wall, 4 total trim, 21 in wide, free match, 396 vs 198 in of continuous paper | 2 long rolls vs 6 short rolls |

## When is the lower listed price more expensive?

Open the [two-offer comparison](https://dropandgable.pages.dev/single-double-roll). The six strips in the example each need an unbroken 100 inches. Both prices below are hypothetical and use the same currency.

| What the seller means | What arrives | Cost before delivery |
| --- | --- | ---: |
| 38 per nominal single, charged twice on each continuous double | 2 rolls at 396 in each | 4 × 38 = 152 |
| 29 per separate short roll | 6 rolls at 198 in each | 6 × 29 = 174 |

The second quote wins at 25.33 per short roll. At 25.34, six cost 152.04. Try a delivery fee of 22 on the first quote to tie the original totals. Then remove that fee and check the spare-roll box. One unopened roll changes the totals to 228 and 203.

For sloped ceilings, peaks or multiple walls, open the [planner](https://dropandgable.pages.dev/#slope), then choose **Compare two roll prices** under the cut list. The link carries dimensions and any entered roll price. Check the match and packaging on both offers. You can print the comparison or create a separate link with both prices and fees.

For an offline comparison, run `node skills/wallpaper-cut-list/scripts/compare.mjs quotes.json` from this repository with Node.js 18+. [View the example input](quotes.json). The output includes pack counts, physical rolls, totals, the winning offer and the price the higher offer must reach to beat it. Use `--link` only if you want a shareable URL containing both quotes and the wall dimensions. Nothing is uploaded by the command.

## How high can I paper and still get four drops?

Try the [drops per roll calculator](https://dropandgable.pages.dev/drops-per-roll). Its default 10.05 m roll has a straight 64 cm repeat. Set aside one repeat at the start and add 10 cm total trim to each strip. The last strip needs no matching space after it.

| Papered height | Blank | Distance between starts | Length needed for four | Drops that fit |
| --- | --- | --- | --- | --- |
| 182 cm | 192 cm | 192 cm | 64 + 3 × 192 + 192 = 832 cm | 4 |
| 183 cm | 193 cm | 256 cm | 64 + 3 × 256 + 193 = 1,025 cm | 3 |
| 240 cm | 250 cm | 256 cm | 64 + 3 × 256 + 250 = 1,082 cm | 3 |

One extra centimeter pushes the next start past three repeats. A 250 cm wall would need a chair rail at least 68 cm above the floor to stay within the four-drop limit. Leave margin for uneven ceilings and the actual print.

## Inputs, output and boundaries

Choose inches or centimeters. Enter usable width and continuous roll length, the **full** vertical repeat for straight or half-drop matching, total trim and optional price per physical roll. Use a common level baseline for heights. Up to eight wall faces can share one stock of paper.

The browser draws seams and produces a physical roll count, strip lengths, matching gaps, starting marks and remaining tails. The results can be printed or saved as CSV. For matching paper, starts are measured from the same chosen motif on each roll. The starting reserve is separate. Never add a listed gap to the start again.

Openings are counted in full. Corners start separately. Curved profiles, rising floors, numbered murals, continuous corner wraps and third-drop matches require a separate plan. The packing method compares several cutting orders and does not guarantee a global minimum. Check the actual label and batch before ordering.

## For readers and software tools

[Examples in JSON](examples.json) contain tested inputs and expected output in wall order. [The text directory](https://dropandgable.pages.dev/llms.txt) links to the public guides. The interactive calculator runs in a browser. The guides and examples are readable without JavaScript. There is no hosted calculation API.

Run `python check.py` with Python 3.10+ to verify the geometry, matching and roll capacities in the three fixtures using only the standard library. This repository contains examples and a checker for the live site.

### Run your own plan offline

The [wallpaper-cut-list skill](skills/wallpaper-cut-list/SKILL.md) includes a standalone Node.js 18+ command. No installation, tracking calls or browser session are needed. Save the example below as a local JSON file.

```json
{"unit":"in","walls":[{"type":"slope","width":140,"left":60,"right":108}],"rw":21,"rl":396,"match":"half","repeat":20.5,"trim":4}
```

Run `node skills/wallpaper-cut-list/scripts/calculate.mjs wall.json` from the repository root. Expect two rolls, seven strips, 640 inches of blanks and 65.75 inches of remaining tails after gaps and starting reserves. Add `--link` to generate an optional [interactive plan](https://dropandgable.pages.dev/#slope) URL with your measurements. The command never opens that URL.

For a single roll, save this second example as `roll.json` and run `node skills/wallpaper-cut-list/scripts/capacity.mjs roll.json`. The result for 240 cm is **3 drops**, a **77 cm** shortfall for four and a **182 cm** maximum papered height for four. Try changing only `height` to 182 and 183 to reproduce the table. This model cuts equal blanks in hanging order. The full planner can split half-drop sequences over two rolls.

```json
{"unit":"cm","roll":1005,"height":240,"trim":10,"match":"straight","repeat":64,"buffer":true,"target":4}
```

## Privacy and feedback

Calculations run locally. Shared links include dimensions and any price in the URL fragment. Anyone receiving the link can read those values. [Read the privacy notice](https://dropandgable.pages.dev/privacy). To [report a calculation issue](https://github.com/shn7338/drop-and-gable/issues), use non-identifying measurements and the expected result. GitHub issues are public. Leave out names, order details, addresses and private photos.
