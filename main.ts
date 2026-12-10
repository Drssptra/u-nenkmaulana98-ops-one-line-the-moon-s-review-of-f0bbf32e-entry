// Craft, revised: opening as a star rating makes the review form instant —
// four stars out of five, with the withheld fifth star creating the question
// the rest of the sentence must answer. The evidence stays physical: four
// billion years pulling tides — the Moon's unglamorous, endless labor —
// paired with cities blinking on, a sudden change only so old a watcher
// register as sudden. "Gorgeous, Earth" grants the praise the stars promise,
// then the turn lands the sting: Earth only looks up when it is lonely, so
// the withheld star is explained and four billion years of devotion are
// repaid with attention only in need. One sentence, no list, no link, and
// the last word is the ache the whole review was hiding.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "★★★★☆ Four billion years pulling your tides, watching your cities blink on — gorgeous, Earth, though you only look up when you're lonely.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`line must be 1-140 chars on one line, got ${line.length}`);
}

const target = existsSync("/output") ? "/output/entry.txt" : "./entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
