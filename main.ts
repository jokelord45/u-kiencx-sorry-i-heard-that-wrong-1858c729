// Sorry, I Heard That Wrong — make.fun entry
// Writes one apology line (<=140 chars) to /output/entry.txt.
// MAKEFUN_OUTPUT overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry — I heard 'wake me at seven' as 'wake me at heaven,' so your one-way flight leaves at dawn. Cancel it, or shall I pack your bags?";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
