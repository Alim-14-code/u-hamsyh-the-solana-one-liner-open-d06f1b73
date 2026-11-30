// The Solana One-Liner Open — entry program.
// Writes a single line of copy pitching Solana to /output/entry.txt.
// The line pitches the network itself (fast settlement) to someone who has
// never used it: no coin, no price, no promised return, no jargon.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "On Solana, your payment lands before the barista finishes writing your name on the cup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
console.log("Entry is a one-line pitch for the network, not a coin.");
