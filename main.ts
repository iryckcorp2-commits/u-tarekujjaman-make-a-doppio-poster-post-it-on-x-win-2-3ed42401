// Doppio poster on X, make.fun entry (Node 22, standard library only).
//
// The entry is the X post itself: a poster about Doppio, an AI note taker for
// meetings in 60+ languages, posted from the public account @mmkduar74 with the
// sponsor caption and a make.fun play code in the post's own text. This program
// only hands the post's address to the house: it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. Nothing this
// program writes about the post is scored; the house reads the post itself
// through FxTwitter's public read.
//
// POST.json holds {"url": "https://x.com/mmkduar74/status/2126998352588091793"}.
//
// That post, by the public account @mmkduar74, carries the Doppio poster
// (poster.png in this repository) and the sponsor caption plus the make.fun
// play code makefun-puppet-woodland-pizza in its own text.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// After that, out/POST.json is byte for byte this directory's POST.json.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, POST_FILE), join(OUTPUT_DIR, POST_FILE));
} catch (err) {
  console.error(
    `Could not copy ${POST_FILE} from ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
