// One-liner entry: the future, as Grandma will judge it.
// Emits a single prediction line to entry.txt in the output folder.

import * as fs from "node:fs";
import * as path from "node:path";

// The punchline in two halves: five-minute logistics, then the guilt trip.
const opening = "By 2030, a drone will deliver Grandma's groceries in five minutes, ";
const closing = "and she'll tip it in cookies and ask why it never calls.";
const prediction = opening + closing;

// Sanity checks before anything touches disk: length cap + no line breaks.
const tooLong = prediction.length > 160;
const empty = prediction.length < 1;
const multiline = /[\r\n]/.test(prediction);

if (empty || tooLong) {
  throw new Error("prediction must be between 1 and 160 characters, got " + prediction.length);
}
if (multiline) {
  throw new Error("prediction must stay on one line");
}

// Resolve where the grader expects the file, creating it if needed.
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(destination, { recursive: true });

const targetFile = path.join(destination, "entry.txt");
fs.writeFileSync(targetFile, prediction + "\n", { encoding: "utf8" });
