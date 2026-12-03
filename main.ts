import { mkdirSync, writeFileSync } from "node:fs";

// One Line Only: The Late-for-Work Excuse Contest
// Final: cat emailed my resignation; HR already threw a leaving party.
const entry =
  "Sorry I'm late — my cat emailed my resignation to the whole office, and HR already threw me a leaving party.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
