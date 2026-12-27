---
name: wallpaper-cut-list
description: Plan wallpaper rolls for flat, sloped or gable walls. Calculate cuts, pattern matching, drops per roll and maximum height. Compare two offers priced by single, double or pack, including delivery and spare rolls.
---

# Wallpaper cut list

Check the usable width and continuous length per physical roll. Several shops price half of a double bolt as one “single”. Keep the printed vertical repeat distinct from the offset. For a 64/32 half-drop, enter 64 as the repeat. Confirm the total trim covers both ends.

Use a level floor as the common height reference. A slope needs both end heights. A gable also needs its peak height and horizontal distance from the left. Do not estimate stair bottoms, curved ceilings, wrapped corners, reverse-hung products or numbered murals with this model.

Run `node scripts/calculate.mjs` from this directory with a single JSON object on standard input, or pass a JSON file path. The script runs offline with Node 18+ and no packages. This example uses inches.

```json
{
  "unit": "in",
  "walls": [{"type":"gable","width":100,"left":40,"right":40,"peak":90,"x":50}],
  "rw":20, "rl":360, "match":"free", "trim":4
}
```

- Set `unit` to `in` or `cm` for every length. Use `rw` and `rl` for roll width and length. Use `left` as the height of a `flat` wall. A `slope` also needs `right`.
- Set `match` to `free`, `straight` or `half`. A patterned match requires `repeat`. Allow the default one-repeat reserve unless each roll starts at the selected motif. Only then use `buffer: false`.
- Optional `seam` accepts `balanced` (default) or `left`. Optional `price` is for a single physical roll. Up to eight wall faces share stock, with the pattern restarted on each wall.
- The optional `--link` prints a browser plan URL without visiting it. It embeds dimensions and price. Keep it private unless sharing was requested. The [public visual planner](https://dropandgable.pages.dev/) can also be used with dimensions entered by hand.

Read each roll’s start from a common motif marked zero after any leading reserve. Each start already includes its preceding gap. Cut order can differ from hanging order. Report rolls, strip lengths, matching assumptions, and whether the result changes between quotes. Check the paper balance and the tallest point inside each width. The example needs five blanks of 64, 84, 94, 84 and 64 inches, hence two rolls.

Treat this as a feasible estimate under the model. Openings stay covered, end trimmings are discarded, extra stock for damage is excluded, and the tested cutting orders may leave room for improvement. Check close fits at full precision with the actual material.

## Single-roll capacity

For equal drops cut in hanging order starting at pattern A, use `node scripts/capacity.mjs` with JSON on standard input or supply the filename. This calculation does not need the width of the roll.

```json
{"unit":"cm","roll":1005,"height":240,"trim":10,"match":"straight","repeat":64,"buffer":true,"target":4}
```

`roll` is continuous length. `height` excludes trim. `target` is an integer from 1 to 100. The match and reserve conventions are the same as above. For this example the usable paper begins after 64 cm. Starts are 256 cm apart, and each blank uses 250 cm. Only three fit. Four require 1,082 cm, a shortfall of 77 cm. Reducing the height to 182 cm allows four drops. At 183 cm the matching gaps return.

Read `max_height_for_target` as the mathematical limit rounded down to 0.001 unit. A null value means even 0.001 does not fit. `tail` is what remains after cutting the maximum number at the supplied height. Use the [interactive height check](https://dropandgable.pages.dev/drops-per-roll) to compare lengths. Use the multi-wall planner for nonuniform heights and alternative cutting orders.

## Compare quotes

Use `node scripts/compare.mjs` with a JSON object on stdin or a path to a JSON file. Offers A and B share the same walls, units and trim. Each offer has its own roll width, continuous length, match and full repeat. The reserve defaults to one repeat for matched paper. Use one currency and decimal strings with up to two decimal places for prices and fees.

```json
{
  "unit":"in","trim":4,"walls":[{"type":"flat","width":120,"left":96}],
  "offers":[
    {"rw":21,"rl":396,"match":"free","basis":"half","price":"38"},
    {"rw":21,"rl":198,"match":"free","basis":"roll","price":"29"}
  ]
}
```

Choose `half` if the seller charges two nominal singles per continuous bolt, `roll` per physical roll or `pack` for the full package. Optional `pack` is the number of physical rolls per pack, default 1. Optional `fee` is the fixed delivery charge per order, default "0". At the top level, `spare: true` requests at least one extra roll before rounding up to packs.

The example costs 152.00 and 174.00. The higher offer must fall to 25.33 per listed unit or less to win. With a spare, the second offer wins 203.00 to 228.00. A null `lower_total` means a tie. A null `price_to_beat_other` means a tie or no qualifying positive two-decimal price. These figures exclude tax, labor and returns.

Only add `--link` when a shareable comparison is requested. Anyone with that URL can read the dimensions, prices and fees. No command opens a link. The [browser comparison](https://dropandgable.pages.dev/single-double-roll) also accepts manual entries.
