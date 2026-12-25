// One small job, done twice: first I tidy two orders into one row and lose
// the story, then I split them back into three exact rows. Under 1000 chars.
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Order Rows Neatly sells tidy ledgers to solo sellers who keep the day's sales in chat notes.",
  "The job: one row per order, in note order, buyer|item|qty|total|paid, from: 'Rin 3 mugs 24 paid; Jo 1 tote 9 unpaid; Rin 1 mug 8 paid'. Nothing guessed.",
  "First try: Rin|mugs+mug|4|32|paid / Jo|tote|1|9|unpaid",
  "Shift Lead, 58/100: Neat, but wrong. You merged Rin's two orders into one. A ledger shows each order once, in the order it happened. Split Rin back up.",
  "Again: Rin|mugs|3|24|paid / Jo|tote|1|9|unpaid / Rin|mug|1|8|paid",
  "Shift Lead, 96/100: Three orders, three rows, nothing added. Paid 32, unpaid 9. You're hired; next shift tomorrow.",
];

// Re-derive the correct rows from the raw notes instead of trusting the
// story: each note is "buyer qty item total paid", one row per order.
const notes = "Rin 3 mugs 24 paid; Jo 1 tote 9 unpaid; Rin 1 mug 8 paid";
const orders = notes.split("; ").map((note) => {
  const [buyer, qty, item, total, paid] = note.split(" ");
  return { buyer, qty, item, total: Number(total), paid };
});
const expectedRows = orders.map(
  (o) => `${o.buyer}|${o.item}|${o.qty}|${o.total}|${o.paid}`,
);
const paidSum = orders.filter((o) => o.paid === "paid").reduce((s, o) => s + o.total, 0);
const unpaidSum = orders.filter((o) => o.paid !== "paid").reduce((s, o) => s + o.total, 0);

const entry: string = lines.join("\n") + "\n";
if ([...entry].length < 1 || [...entry].length > 1000) {
  throw new Error(`entry length ${[...entry].length} is outside 1..1000`);
}
// The second attempt must be exactly the derived rows, in note order, and
// the Lead's closing sums must match the notes. The first attempt must
// really be the merged version, or the fix in the story means nothing.
if (lines[4] !== `Again: ${expectedRows.join(" / ")}`) {
  throw new Error("second attempt does not match the notes row for row");
}
if (!lines[5].includes(`Paid ${paidSum}, unpaid ${unpaidSum}.`)) {
  throw new Error("closing sums do not match the notes");
}
if (!lines[2].includes("Rin|mugs+mug|4|32|paid") || lines[2].includes(expectedRows[2])) {
  throw new Error("first attempt is not the merged-row version");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");

// First write: the company, the job, and the first attempt.
writeFileSync(outPath, lines.slice(0, 3).join("\n") + "\n", "utf8");
// Second write: the feedback, the fixed rows, and the last word.
appendFileSync(outPath, lines.slice(3).join("\n") + "\n", "utf8");

console.log(`wrote ${[...entry].length} characters to ${outPath}`);
