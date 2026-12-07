// One Line, One Excuse — make.fun entry.
// The joke: the delay is blamed on the game being accidentally too beatable,
// so the studio claims it must protect the loading screen's screen time.
// Writes one original line (at most 200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `We delayed again because testers kept beating the final boss in the tutorial, and our lawyers insist players deserve to at least see the loading screen.`;

// The excuse has to fit the 200-char cap on a single line; verify
// before anything is written so a bad edit cannot slip into /output.
const excuseChars = LINE.length;
if (excuseChars > 200) throw new Error(`excuse too long: ${excuseChars}`);
if (/[\r\n]/.test(LINE)) throw new Error("excuse must not wrap lines");
console.log(`excuse gate ok at ${excuseChars}/200 chars`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one excuse sentence, inside the 200-char gate.
