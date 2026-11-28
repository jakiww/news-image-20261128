// News-image entry for 28 November 2026. The image is the entry.png beside
// this file; the program copies it into the output directory the grader
// reads, and does nothing else: no network, no randomness, the same bytes
// out on every run.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");
copyFileSync(new URL("./entry.png", import.meta.url), target);
console.error(`copied entry.png (${statSync(target).size} bytes) to ${target}`);
