import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "You packed for a weekend, shopped for a season, and left me by the door for a week; I now identify as storage.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
