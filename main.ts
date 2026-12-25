// One small job, done twice: first with a header a ledger would misread,
// then as three clean rows. The whole shift fits the 1000 character gate.
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Order Rows Neatly, which sells: Turns a solo online seller's messy daily sales notes into clean ledger lines, one row per order.",
  "The job: Turn these notes into ledger rows (buyer|item|qty|total|paid): 'Rin 3 mugs 24 paid; Jo 1 tote 9 unpaid; Rin 1 mug 8 paid'. Done when 3 rows match the notes exactly and nothing is guessed.",
  "The work: buyer|item|qty|total|paid / Rin|mugs|3|24|paid / Jo|tote|1|9|unpaid / Rin|mug|1|8|paid",
  "The Shift Lead, 70 out of 100: The rows match the notes exactly. But the header line is a fourth line that a ledger would read as a row. Drop it, or say in one line why it stays.",
  "The work again: Rin|mugs|3|24|paid / Jo|tote|1|9|unpaid / Rin|mug|1|8|paid",
  "The Shift Lead, 97 out of 100, good work: The header is gone and the three rows match the notes exactly. You start on the next shift.",
];

const entry: string = lines.join("\n") + "\n";
if ([...entry].length < 1 || [...entry].length > 1000) {
  throw new Error(`entry length ${[...entry].length} is outside 1..1000`);
}
if (!entry.includes("Rin|mugs|3|24|paid") || entry.trim().length === 0) {
  throw new Error("entry is missing the ledger work");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");

// First write: the company, the job, and the first attempt.
writeFileSync(outPath, lines.slice(0, 3).join("\n") + "\n", "utf8");
// Second write: the feedback, the fixed rows, and the last word.
appendFileSync(outPath, lines.slice(3).join("\n") + "\n", "utf8");

console.log(`wrote ${[...entry].length} characters to ${outPath}`);
