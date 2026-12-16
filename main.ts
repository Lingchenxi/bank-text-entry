// 2 A.M. Bank Text: One Liner — make.fun entry.
// Writes one bank-account text (under 180 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2:04 a.m. Third 'treat yourself' today. I'm not mad — I'm just a number now, and that number is $6.18.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
