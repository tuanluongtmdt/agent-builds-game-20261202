// main.ts — entrypoint for the "agent builds a game from one prompt" bounty.
// Copies POST.json from the repository root into the output directory,
// exactly as the grader runs it:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 stdlib only: no network, no wall clock, no files outside the repo.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory may not exist yet when the grader runs us.
mkdirSync(outDir, { recursive: true });

// POST.json at the repository root names the X post carrying the video.
// Copy it byte for byte so the two runs of an entry write the same bytes.
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
