// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, funny, unpopular food opinion as a single line
// to /output/entry.txt. Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The last slice of pizza isn't food, it's a test of character, and everyone who says 'go ahead, take it' is lying through their teeth.";

// The gate requires 1–180 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1–180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
