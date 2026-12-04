// The Router's Alibi — make.fun one-liner entry.
// Writes a single funny line, spoken in the voice of a WiFi router
// explaining why it dropped the connection at the worst possible moment,
// to /output/entry.txt. Node standard library only, no network, fully
// deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped you mid-interview because even I couldn't listen to another lie about your Excel skills.";

// The gate allows at most 140 characters of text; fail loudly instead of
// ever writing an invalid entry.
if (LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, over the 140 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
