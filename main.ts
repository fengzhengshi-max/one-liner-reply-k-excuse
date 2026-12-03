// The Worst Excuse for Replying "k" — entry program.
//
// One funny line: the excuse for answering a three-paragraph
// message with a single letter. The thumb did the reading, the
// drafting and the quitting, all on its own. Writes the line to
// /output/entry.txt. Node 22, no dependencies, no network; run
// it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "I read all three paragraphs twice, wrote you a whole essay in my head, then my thumb filed for early retirement and left you with k.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function validate(text: string): string | null {
  if (!text) return "entry is empty";
  if (text.trim().length === 0) return "entry must not be only whitespace";
  if (text !== text.trim()) return "entry starts or ends with whitespace";
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    return `entry is ${text.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`;
  }
  return null;
}

const problem = validate(ENTRY);
if (problem !== null) {
  console.error(`error: ${problem}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
