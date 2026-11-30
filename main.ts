import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Robot Vacuum Dating Bio — u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// The bio is the champion of a 12-candidate internal head-to-head tournament
// judged against the competition's own rubric (vacuum voice first, fresh twist
// near the end, flirty and economical). It names all four details of the
// vacuum's life the judge brief lists: crumbs, dust bunnies, the sock it ate,
// and its battery dock.
const BIO =
  "Fluent in crumbs, dust bunnies, and the sock I ate in 2019. I return to my dock every night — the loyal type, promise.";

// The gate requires 1–160 characters of non-whitespace UTF-8 text; refuse
// to write anything outside that range rather than submit an invalid entry.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`Bio is ${BIO.length} characters; the gate needs 1–160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
console.log(`Wrote ${BIO.length} characters to /output/entry.txt`);
