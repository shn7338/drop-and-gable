import { readFileSync } from 'node:fs';
import { yieldPlan } from './yield.mjs';

try {
  const args = process.argv.slice(2);
  if (args.length > 1) throw Error('Usage: node capacity.mjs [roll.json]');
  let data;
  try {
    data = JSON.parse(readFileSync(args[0] ?? 0, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    throw Error('Provide a readable JSON object on stdin or in a file.');
  }
  const { unit, roll, height, trim, match, repeat, target, buffer = true } = data ?? {};
  if (!['cm', 'in'].includes(unit)) throw Error('Choose cm or in for all lengths.');
  if (typeof buffer !== 'boolean') throw Error('Set buffer to true or false.');
  const r = yieldPlan({ roll, height, trim, match, repeat, target, buffer });
  const round = n => +n.toFixed(8);
  console.log(JSON.stringify({
    unit, target, full_drops: r.count, max_height_for_target: r.limit || null,
    required_length: round(r.need), shortfall: round(r.shortfall),
    leading_reserve: round(r.lead), blank_length: round(r.blank),
    start_spacing: round(r.pitch), matching_gap: round(Math.max(0, r.gap)), tail: round(r.tail)
  }, null, 2));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
