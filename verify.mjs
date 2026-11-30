// Local verification for the Solana One-Liner Open entry.
// Checks the gate the sealed scorer applies: /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space. Also checks the
// entry stays on-subject: no coin, price or return language.
import { readFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");

let ok = true;
const fail = (msg) => {
  ok = false;
  console.error(`FAIL: ${msg}`);
};

if (text.length < 1 || text.length > 200) {
  fail(`entry is ${text.length} characters, must be 1-200`);
}
if (text.trim().length === 0) fail("entry is only white space");
if (text.includes("\n")) fail("entry must be a single line");

const banned = /\b(price|profit|return|invest|moon|pump|10x|100x|cheap coin|buy sol)\b/i;
if (banned.test(text)) fail("entry pitches a coin, price or return");

console.log(`entry: ${JSON.stringify(text)}`);
console.log(`characters: ${text.length}`);
console.log(ok ? "OK" : "NOT OK");
process.exit(ok ? 0 : 1);
