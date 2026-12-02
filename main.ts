// The Microwave's Best Excuse — make.fun program/v1 entry.
//
// The program writes one line to /output/entry.txt: the excuse the microwave
// offers when the food comes out cold but the plate kept turning the whole
// time. The line is the microwave itself speaking, in its own deadpan voice:
// vain about the spin, silent about the heat — it admired the rotation for
// three minutes instead of warming a thing.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your food is cold because I spent the last three minutes admiring how well it spins.";

// The gate only accepts UTF-8 text of 1 to 280 characters, so refuse to
// write anything outside that range instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
