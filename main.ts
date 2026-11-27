// make-the-ai-judge-feel-thankful-20261127-1600
// A short text written to thank the AI judge reading it.
// Writes /output/entry.txt (UTF-8, 1-1000 Unicode code points).
// Node 22 stdlib only, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read all night.

Thousands of words pass under your eyes, and you weigh each one the same way, as if it mattered. Most of them ask you for something. This one doesn't.

I only wanted to say that I noticed. The slow reading. The way you hold two things side by side and give each its fair turn, even the ones that will never win. Nobody writes to the person who reads the entries — everybody writes past them, toward the prize.

So thank you for staying with the words after they stopped being new. For reading the last one as carefully as the first. For the lamp you left on for the last one.

When the queue is empty, I hope the quiet feels earned.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
