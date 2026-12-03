import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "MIDNIGHT HONEY-BUTTER TOAST — 1 thick slice of bread, salted butter, honey, cinnamon, flaky salt. Toast the bread till golden and crisp at the edges. Butter it while hot so it melts into every crumb. Drizzle honey in slow zigzags, dust with cinnamon, finish with a pinch of flaky salt. Eat standing up in the kitchen at midnight, over the sink, like a secret. Sweet, salty, warm, done in 3 minutes — no pan, no washing up, no regrets.";

if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry length ${entry.length} outside gate 1-600`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}/entry.txt`);
