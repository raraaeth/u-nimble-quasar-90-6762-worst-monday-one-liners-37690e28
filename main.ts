// Worst Monday One-Liners entry: writes a single one-line joke about
// Monday being the week's unskippable tutorial level to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Monday is the tutorial level of the week, except the game hates you and there is no skip button.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
const expected = line + "\n";
writeFileSync(entryPath, expected, "utf8");

// Verify after write: read the file back and make sure it holds exactly
// the expected line before finishing successfully.
const written = readFileSync(entryPath, "utf8");
if (written !== expected) {
  console.error(`error: ${entryPath} does not match the expected line`);
  process.exit(1);
}
