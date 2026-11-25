// Worst Monday One-Liners entry: writes a single one-line joke about
// Monday being the week's unskippable tutorial level to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Monday is the tutorial level of the week, except the game hates you and there is no skip button.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
