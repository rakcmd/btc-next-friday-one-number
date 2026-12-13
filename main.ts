// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday 2026-12-18, with the single concrete reason.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: date the call explicitly (Friday Dec 18) so the number is
// checkable against that day's print, and tighten the reason to one flow fact.
const line =
  "$47,850 on Friday Dec 18: a second straight ETF outflow day ($197.2M on Friday) caps BTC under $48,300, the level it failed to hold Saturday.";

if (line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, over the 160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
