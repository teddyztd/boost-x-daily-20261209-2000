// Entry program for the make.fun boost-x bounty (Node 22, stdlib only).
//
// The entry itself is the four X posts; this program only hands their
// addresses in. It reads POSTS.json from the repository root and writes
// the same bytes to the grader's output directory, then exits 0. It reads
// no network, no wall clock and no file outside the repository, so its
// two runs write identical bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where the repository was unpacked, and where the grader wants output.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(botDir, 'POSTS.json');
const outputPath = join(outputDir, 'POSTS.json');

let posts: Buffer;
try {
  posts = readFileSync(postsPath);
} catch (error) {
  console.error(`Could not read POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  writeFileSync(outputPath, posts);
} catch (error) {
  console.error(`Could not write POSTS.json to ${outputDir}: ${(error as Error).message}`);
  process.exit(1);
}
