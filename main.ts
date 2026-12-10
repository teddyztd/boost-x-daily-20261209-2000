// Boost-posts entry for make.fun (Node 22, standard library only).
// The entry is the X posts themselves; this program only hands in their
// addresses. It copies POSTS.json from the repository root into the
// grader's output directory and exits 0.
//
// Run locally as:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
