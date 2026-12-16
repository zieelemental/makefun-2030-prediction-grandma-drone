// One-liner entry: the future, as Grandma will judge it.
// Emits a single prediction line to entry.txt in the output folder.

import * as fs from "node:fs";
import * as path from "node:path";

// The punchline in two halves: five-minute logistics, then the guilt trip.
const opening = "By 2030, a drone will deliver Grandma's groceries in five minutes, ";
const closing = "and she'll tip it in cookies and ask why it never calls.";
const prediction = opening + closing;

// Bounty limits, named so the guard below reads like the rules do.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Validate the prediction before anything touches disk.
// Keeping this as a named function makes the one-line contract explicit
// and easy to re-check if the wording is ever tweaked.
function validatePrediction(text: string): void {
  const tooLong = text.length > MAX_CHARS;
  const empty = text.length < MIN_CHARS;
  const multiline = /[\r\n]/.test(text);
  // A line of pure spaces would pass the length check yet say nothing,
  // and stray padding would waste characters the joke could be using.
  const whitespaceOnly = text.trim().length === 0;
  const padded = text !== text.trim();

  if (empty || tooLong) {
    throw new Error(
      "prediction must be between " + MIN_CHARS + " and " + MAX_CHARS + " characters, got " + text.length
    );
  }
  if (whitespaceOnly || padded) {
    throw new Error("prediction must not be blank or padded with whitespace");
  }
  if (multiline) {
    throw new Error("prediction must stay on one line");
  }
}

// Write the validated line to entry.txt in the grader's output folder,
// creating that folder first when it does not exist yet.
function writeEntry(text: string): void {
  const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(destination, { recursive: true });

  const targetFile = path.join(destination, "entry.txt");
  fs.writeFileSync(targetFile, text + "\n", { encoding: "utf8" });
}

validatePrediction(prediction);
writeEntry(prediction);
