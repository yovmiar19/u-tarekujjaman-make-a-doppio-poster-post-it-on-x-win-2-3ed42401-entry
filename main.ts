// Entry program for make.fun bounty
// u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401
// ("Make a Doppio poster, post it on X, win $2").
//
// The entry itself is the X post: an original Doppio poster image, posted
// from a public account with the caption the bounty rules ask for. This
// program does one thing only: it hands the gate the address of that post
// by copying POST.json from the repository root into the output directory,
// where the house reads it. Nothing this program writes is scored; the
// house reads the post itself through FxTwitter.
//
// Node 22, standard library only, no network at runtime. Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POST.json");
const target = join(OUTPUT_DIR, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(source);
} catch (err) {
  console.error(`POST.json could not be read from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error(`POST.json at ${source} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || typeof (parsed as { url?: unknown }).url !== "string") {
  console.error(`POST.json at ${source} must be a JSON object with a string "url" field.`);
  process.exit(1);
}

const postUrl = (parsed as { url: string }).url;
if (!postUrl.startsWith("https://")) {
  console.error(`POST.json at ${source} must name the post with an https:// address, got: ${postUrl}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(target, raw);
console.log(`POST.json copied to ${target} (post: ${postUrl})`);
