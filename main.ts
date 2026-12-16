import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2030, a drone will deliver Grandma's groceries in five minutes, and she'll tip it in cookies and ask why it never calls.";

if (line.length === 0 || line.length > 160) {
  throw new Error(`Entry line is ${line.length} characters, outside the 1-160 limit.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry line must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
