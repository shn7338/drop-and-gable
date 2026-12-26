---
name: wallpaper-cut-list
description: Estimate physical wallpaper rolls and per-strip cut positions from measured flat, sloped or gable walls, with straight, free or half-drop matching. Use for home decorating and roll quote comparisons.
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
