import { mkdirSync, writeFileSync } from "node:fs";

// Battery as fed-up employee: the 20% warning was the notice period.
const line =
  "I didn't die at 12%; I quit. You ignored 20%, then used Maps to walk 200 meters straight.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
