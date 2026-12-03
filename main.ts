// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
//
// The entry is the four quote posts on X listed in POSTS.json. This program
// only carries that list from the repository into the output directory so the
// grader can read it; nothing this program writes is scored. It uses the
// Node standard library only, reads no network and no clock, and writes the
// same bytes on every run.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

if (!existsSync(SOURCE)) {
  console.error(`POSTS.json not found in ${BOT_DIR}`);
  process.exit(1);
}

// Refuse to hand over a broken list: the file must parse as JSON and hold
// a "posts" array of addresses. Failing loudly here is better than copying
// a file the house would refuse.
const parsed = JSON.parse(readFileSync(SOURCE, 'utf8'));
if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

// The bounty takes 1 to 4 posts, each one an address string.
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${parsed.posts.length}`);
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== 'string' || post.trim() === '') {
    console.error('POSTS.json holds a post that is not a non-empty address string');
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
